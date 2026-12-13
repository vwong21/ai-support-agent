package com.aisupportagent.controller;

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
import com.aisupportagent.model.Case;
import com.aisupportagent.service.ChatPipeline;
import com.aisupportagent.session.ChatSession;
import com.aisupportagent.session.SessionStore;

@RestController
public class ChatController {
    private final ChatPipeline chatPipeline;
    private final SessionStore session;

    public ChatController(ChatPipeline chatPipeline, SessionStore session) {
        this.chatPipeline = chatPipeline;
        this.session = session;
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
        Case userCase = chat.getActiveCase();
        return new LogResponse(chatId, chat.getState(), chat.getCases(), chat.getActiveCase());
    }
}
