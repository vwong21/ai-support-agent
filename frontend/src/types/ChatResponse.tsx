import type { SessionState } from "./SessionState";

export interface ChatResponse {
    chatId: string;
    reply: string;
    state: SessionState;
    missingFields: string[];
    details: Record<string, unknown>;
}
