package com.customersupportai.service;

import com.customersupportai.dto.ChatInput;
import com.customersupportai.dto.ChatResponse;
import com.customersupportai.session.ChatSession;
import com.customersupportai.session.SessionState;

public interface StateHandler {
    SessionState state();

    ChatResponse handleMessage(ChatSession session, ChatInput input);
}