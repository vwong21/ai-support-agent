import type { Message } from "../types/Message";

interface ChatSessionProps {
    className?: string;
    messages: Message[];
}

export function ChatSession({ className = "", messages }: ChatSessionProps) {
    return (
        <section className={className}>
            <div>
                {messages.map((message, index) => (
                    <p key={index}>{message.message}</p>
                ))}
            </div>
        </section>
    );
}
