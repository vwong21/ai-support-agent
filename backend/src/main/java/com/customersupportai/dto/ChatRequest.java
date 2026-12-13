package com.customersupportai.dto;

public record ChatRequest(String chatId, String message) implements ChatInput {

}
