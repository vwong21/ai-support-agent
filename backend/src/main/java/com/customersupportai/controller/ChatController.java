package com.customersupportai.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.customersupportai.dto.ChatRequest;
import com.customersupportai.dto.ChatResponse;
import com.customersupportai.dto.ConfirmationRequest;
import com.customersupportai.dto.DetailsRequest;
import com.customersupportai.dto.testing.LogResponse;
import com.customersupportai.model.Case;
import com.customersupportai.service.ChatPipeline;
import com.customersupportai.session.ChatSession;
import com.customersupportai.session.SessionStore;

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
