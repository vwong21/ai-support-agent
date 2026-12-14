package com.aisupportagent.llmmodel;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Component;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.messages.Message;
import com.anthropic.models.messages.MessageCreateParams;
import com.anthropic.models.messages.Model;

@Component
public class AntrhopicModel {
    private final AnthropicClient client;
    private final String sop;

    public AntrhopicModel(@Value("${app.api-key}") String apiKey,
            @Value("classpath:prompts/general-questions-sop.md") Resource sopResource) throws IOException {
        this.client = AnthropicOkHttpClient.builder().apiKey(apiKey).build();
        this.sop = new String(sopResource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
    }

    public Message call() {
        MessageCreateParams params = MessageCreateParams.builder().maxTokens(1024L)
                .addUserMessage("I didn't receive a time frame yet for my order. When will I receive it?")
                .system(sop)
                .model(Model.CLAUDE_HAIKU_5_5).build();
        Message message = client.messages().create(params);
        return message;
    }
}
