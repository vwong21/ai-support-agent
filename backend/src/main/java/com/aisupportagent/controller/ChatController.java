package com.aisupportagent.controller;

import java.util.stream.Collectors;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.aisupportagent.dto.ChatRequest;
import com.aisupportagent.dto.ChatResponse;
import com.aisupportagent.dto.ConfirmationRequest;
import com.aisupportagent.dto.DetailsRequest;
import com.aisupportagent.dto.testing.LogResponse;
import com.aisupportagent.llmmodel.AntrhopicModel;
import com.aisupportagent.service.ChatPipeline;
import com.aisupportagent.session.ChatSession;
import com.aisupportagent.session.SessionStore;
import com.anthropic.models.messages.Message;
import com.anthropic.models.messages.TextBlock;

@RestController
public class ChatController {
    private final ChatPipeline chatPipeline;
    private final SessionStore session;
    private final AntrhopicModel model;

    public ChatController(ChatPipeline chatPipeline, SessionStore session, AntrhopicModel model) {
        this.chatPipeline = chatPipeline;
        this.session = session;
        this.model = model;
    }

    @RequestMapping("/")
    public String home() {
        return "Hello World!";
    }

    @PostMapping("/chat")
    public ChatResponse chat(@RequestBody ChatRequest request) {
        return chatPipeline.handle(request);
    }

    @PostMapping("/chat/details")
    public ChatResponse chatDetails(@RequestBody DetailsRequest request) {
        return chatPipeline.handle(request);
    }

    @PostMapping("/chat/confirmation")
    public ChatResponse chatConfirmation(@RequestBody ConfirmationRequest request) {
        return chatPipeline.handle(request);
    }

    @GetMapping("/log/{chatId}")
    public LogResponse log(@PathVariable String chatId) {
        ChatSession chat = session.get(chatId);
        return new LogResponse(chatId, chat.getState(), chat.getCases(), chat.getActiveCase());
    }

    @GetMapping("/ai")
    public String ai() {
        Message res = model.call();
        System.out.println(res);
        return res.content().stream()
                .flatMap(block -> block.text().stream())
                .map(TextBlock::text)
                .collect(Collectors.joining());
    }
}
