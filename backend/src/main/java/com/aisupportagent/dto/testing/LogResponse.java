package com.aisupportagent.dto.testing;

import java.util.List;

import com.aisupportagent.model.Case;
import com.aisupportagent.session.SessionState;

public record LogResponse(String chatId, SessionState state, List<Case> cases, Case activeCase) {

}
