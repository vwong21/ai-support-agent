package com.aisupportagent.llmmodel;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Component;

import com.aisupportagent.session.Message;
import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.messages.MessageCreateParams;
import com.anthropic.models.messages.Model;
import com.anthropic.models.messages.TextBlock;

@Component
public class AnthropicModel {
    private final AnthropicClient client;
    private final String sop;

    public AnthropicModel(@Value("${app.api-key}") String apiKey,
            @Value("classpath:prompts/general-questions-sop.md") Resource sopResource) throws IOException {
        this.client = AnthropicOkHttpClient.builder().apiKey(apiKey).build();
        this.sop = new String(sopResource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
    }

    public String call(List<Message> messages) {
        var builder = MessageCreateParams.builder()
                .maxTokens(1024L)
                .system(sop)
                .model(Model.CLAUDE_HAIKU_5_5);

        for (Message m : messages) {
            if (m.getContent() == null || m.getContent().isBlank())
                continue;
            switch (m.getRole()) {
                case CUSTOMER -> builder.addUserMessage(m.getContent());
                case ASSISTANT -> builder.addAssistantMessage(m.getContent());
                default -> {
                }
            }
        }

        var reply = client.messages().create(builder.build());

        return reply.content().stream()
                .flatMap(block -> block.text().stream())
                .map(TextBlock::text)
                .collect(Collectors.joining());
    }
}