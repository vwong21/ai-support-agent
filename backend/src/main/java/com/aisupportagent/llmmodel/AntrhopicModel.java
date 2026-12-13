package com.aisupportagent.llmmodel;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import com.anthropic.client.AnthropicClient;
import com.anthropic.client.okhttp.AnthropicOkHttpClient;
import com.anthropic.models.messages.Message;
import com.anthropic.models.messages.MessageCreateParams;
import com.anthropic.models.messages.Model;

@Component
public class AntrhopicModel {
    private final AnthropicClient client;

    public AntrhopicModel(@Value("${app.api-key}") String apiKey) {
        this.client = AnthropicOkHttpClient.builder().apiKey(apiKey).build();
    }

    public Message call() {
        MessageCreateParams params = MessageCreateParams.builder().maxTokens(1024L).addUserMessage("Hello, world")
                .model(Model.CLAUDE_HAIKU_5_5).build();
        Message message = client.messages().create(params);
        return message;
    }
}
