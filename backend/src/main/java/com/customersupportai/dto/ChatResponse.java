package com.customersupportai.dto;

import java.util.List;
import java.util.Map;

import com.customersupportai.session.SessionState;

public record ChatResponse(String chatId, String reply, SessionState state, List<String> missingFields,
        Map<String, Object> details) {

    public static ChatResponse reply(String chatId, String reply, SessionState state, List<String> missingFields,
            Map<String, Object> details) {
        return new ChatResponse(chatId, reply, state, missingFields, details);
    }
}
