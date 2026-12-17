export interface Message {
    id: string;
    role: "user" | "assistant";
    message: string;
}
