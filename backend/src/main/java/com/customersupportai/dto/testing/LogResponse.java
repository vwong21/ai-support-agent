package com.customersupportai.dto.testing;

import java.util.List;

import com.customersupportai.model.Case;
import com.customersupportai.session.SessionState;

public record LogResponse(String chatId, SessionState state, List<Case> cases, Case activeCase) {

}
