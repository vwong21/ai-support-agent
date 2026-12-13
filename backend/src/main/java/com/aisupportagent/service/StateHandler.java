package com.aisupportagent.service;

import com.aisupportagent.dto.ChatInput;
import com.aisupportagent.dto.ChatResponse;
import com.aisupportagent.session.ChatSession;
import com.aisupportagent.session.SessionState;

public interface StateHandler {
    SessionState state();

    ChatResponse handleMessage(ChatSession session, ChatInput input);
}