export interface ChatResponse {
    chatId: string;
    reply: string;
    state: string;
    missingFields: string[];
    details: Record<string, unknown>;
}
