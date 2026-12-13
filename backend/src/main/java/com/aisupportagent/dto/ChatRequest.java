package com.aisupportagent.dto;

public record ChatRequest(String chatId, String message) implements ChatInput {

}
