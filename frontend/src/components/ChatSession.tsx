import type { Message } from "../types/Message";
import { DetailsForm } from "./DetailsForm";

interface ChatSessionProps {
    className?: string;
    messages: Message[];
    state: "CHATTING" | "COLLECTING" | "CONFIRMATION";
}

export function ChatSession({
    className = "",
    messages,
    state = "CHATTING",
}: ChatSessionProps) {
    return (
        <section className={className}>
            <div className={"messages-container"}>
                {messages.map((message, index) => (
                    <div
                        key={index}
                        className={`chat-container ${message.role} fade-in`}
                    >
                        <div className={"chat-bubble"}>{message.message}</div>
                    </div>
                ))}
                {state == "COLLECTING" && <DetailsForm />}
            </div>
        </section>
    );
}
