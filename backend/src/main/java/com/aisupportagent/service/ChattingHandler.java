package com.aisupportagent.service;

import java.net.http.HttpClient;
import java.time.Duration;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.client.JdkClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestClientResponseException;

import com.aisupportagent.dto.ChatInput;
import com.aisupportagent.dto.ChatRequest;
import com.aisupportagent.dto.ChatResponse;
import com.aisupportagent.dto.ClassifyRequest;
import com.aisupportagent.dto.ClassifyResponse;
import com.aisupportagent.dto.ConfirmationRequest;
import com.aisupportagent.dto.DetailsRequest;
import com.aisupportagent.llmmodel.AnthropicModel;
import com.aisupportagent.model.Case;
import com.aisupportagent.model.CaseType;
import com.aisupportagent.session.ChatSession;
import com.aisupportagent.session.Message;
import com.aisupportagent.session.Role;
import com.aisupportagent.session.SessionState;

// Handler for sessions in CHATTING status. Case has not yet been classified
@Component
public class ChattingHandler implements StateHandler {
    private static final Logger log = LoggerFactory.getLogger(ChattingHandler.class);

    // Possible responses for cancellations to make interactions unique
    private static final List<String> CANCELLATION_OPENERS = List.of(
            "I can help with that. Please fill in the details below and I'll get your cancellation request ready.",
            "Sure, I can help you cancel an order. Please provide the details below and I'll take it from there.",
            "Thanks for letting me know. Please enter the details below so I can set up your cancellation request.");

    // Possible responses for return exchanges to make interactions unique
    private static final List<String> RETURN_EXCHANGE_OPENERS = List.of(
            "I can help with that. Please fill in the details below and I'll get your return or exchange request ready.",
            "Sure, I can help you with a return or exchange. Please provide the details below and I'll take it from there.",
            "Thanks for letting me know. Please enter the details below so I can set up your return or exchange request.");

    // Possible responses for service requests to make interactions unique
    private static final List<String> SERVICE_REQUEST_OPENERS = List.of(
            "I can help with that. Please fill in the details below and I'll get your service request ready.",
            "Sure, I can help you arrange service. Please provide the details below and I'll take it from there.",
            "Thanks for letting me know. Please enter the details below so I can set up your service request.");

    // Possible responses for appliance conditions to make interactions unique
    private static final List<String> APPLIANCE_CONDITION_OPENERS = List.of(
            "I'm sorry to hear that. Please fill in the details below and I'll get your report ready.",
            "I'm sorry about the trouble with your appliance. Please provide the details below and I'll take it from there.",
            "Thanks for letting me know. Please enter the details below and provide pictures of the issue so I can set up your report.");

    // Configure and build restClient to make HTTP request to classifier
    private final RestClient restClient;
    private final AnthropicModel anthropicModel;

    public ChattingHandler(RestClient.Builder restClientBuilder, AnthropicModel anthropicModel) {
        HttpClient httpClient = HttpClient.newBuilder()
                .version(HttpClient.Version.HTTP_1_1)
                .connectTimeout(Duration.ofSeconds(3))
                .build();

        JdkClientHttpRequestFactory factory = new JdkClientHttpRequestFactory(httpClient);
        factory.setReadTimeout(Duration.ofSeconds(5));

        this.restClient = restClientBuilder
                .baseUrl("http://localhost:8000")
                .requestFactory(factory)
                .build();
        this.anthropicModel = anthropicModel;
    }

    @Override
    public SessionState state() {
        return SessionState.CHATTING;
    }

    @Override
    public ChatResponse handleMessage(ChatSession session, ChatInput input) {
        switch (input) {
            case ChatRequest r -> {
                CaseType type = classify(r.message()).caseType();

                return switch (type) {
                    case CANCELLATION -> openCaseWithReply(session, type, CANCELLATION_OPENERS);
                    case RETURN_EXCHANGE -> openCaseWithReply(session, type, RETURN_EXCHANGE_OPENERS);
                    case SERVICE_REQUEST -> openCaseWithReply(session, type, SERVICE_REQUEST_OPENERS);
                    case APPLIANCE_CONDITION -> openCaseWithReply(session, type, APPLIANCE_CONDITION_OPENERS);
                    case OFF_TOPIC -> ChatResponse.reply(session.getChatId(),
                            "I can only help with orders and appliance service.", session.getState(), List.of(),
                            Map.of());
                    case GENERAL_QUESTION -> handleGeneralQuestion(session);
                    case UNKNOWN -> ChatResponse.reply(session.getChatId(),
                            "Could you tell me a bit more about what you need help with?", session.getState(),
                            List.of(), Map.of());
                };
            }
            case DetailsRequest d -> {
                return ChatResponse.reply(session.getChatId(), "Please tell me what you need help with first.",
                        session.getState(), List.of(), Map.of());
            }
            case ConfirmationRequest c -> {
                return ChatResponse.reply(session.getChatId(), "Please tell me what you need help with first.",
                        session.getState(), List.of(), Map.of());
            }
        }

    }

    private void openCase(ChatSession session, CaseType type) {
        // Create new case and set the case type
        Case newCase = new Case();
        newCase.setCaseType(type);

        // Add the case to session and set state to COLLECTING
        session.addCase(newCase);
        session.setState(SessionState.COLLECTING);
    }

    private String pick(List<String> options) {
        // Pick a random option
        return options.get(ThreadLocalRandom.current().nextInt(options.size()));
    }

    private ClassifyResponse classify(String message) {
        try {
            // Call classifier service. Returns ClassifyResponse holding CaseType
            ClassifyResponse response = restClient.post().uri("/classify")
                    .body(new ClassifyRequest(message))
                    .retrieve().body(ClassifyResponse.class);
            if (response == null) {
                return new ClassifyResponse(CaseType.UNKNOWN);
            }
            return response;
        } catch (RestClientResponseException e) {
            log.error("Classifier returned {}: {}", e.getStatusCode(), e.getResponseBodyAsString());
            return new ClassifyResponse(CaseType.UNKNOWN);
        } catch (RestClientException e) {
            log.error("Classifier call failed", e);
            return new ClassifyResponse(CaseType.UNKNOWN);
        }
    }

    private ChatResponse openCaseWithReply(ChatSession session, CaseType type, List<String> openers) {
        openCase(session, type);
        return ChatResponse.reply(session.getChatId(), pick(openers), session.getState(), List.of(), Map.of());
    }

    private ChatResponse handleGeneralQuestion(ChatSession session) {
        List<Message> messages = session.getMessages();
        String res = anthropicModel.call(messages);
        session.addMessage(new Message(Role.ASSISTANT, res));
        return ChatResponse.reply(session.getChatId(), res, session.getState(), List.of(), Map.of());
    }
}