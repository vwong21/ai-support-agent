import type { Message } from "../types/Message";

interface ChatSessionProps {
    className?: string;
    messages: Message[];
}

export function ChatSession({ className = "", messages }: ChatSessionProps) {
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
            </div>
        </section>
    );
}
