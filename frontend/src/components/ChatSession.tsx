import type { Details } from "../types/Details";
import type { Message } from "../types/Message";
import { DetailsForm } from "./DetailsForm";

interface ChatSessionProps {
    className?: string;
    messages: Message[];
    state: "CHATTING" | "COLLECTING" | "CONFIRMATION";
    onDetailsSubmit: (details: Details) => void;
    submitting: boolean;
}

export function ChatSession({
    className = "",
    messages,
    state = "CHATTING",
    onDetailsSubmit,
    submitting,
}: ChatSessionProps) {
    return (
        <section className={className}>
            <div className={"messages-container"}>
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`chat-container ${message.role} fade-in`}
                    >
                        <div className={"chat-bubble"}>{message.message}</div>
                    </div>
                ))}
                {state == "COLLECTING" && (
                    <DetailsForm
                        onSubmit={onDetailsSubmit}
                        submitting={submitting}
                    />
                )}
            </div>
        </section>
    );
}
