interface ChatSessionProps {
    className?: string;
    messages: string[];
}

export function ChatSession({ className = "", messages }: ChatSessionProps) {
    return (
        <section className={className}>
            <div>
                {messages.map((message, index) => (
                    <p key={index}>{message}</p>
                ))}
            </div>
        </section>
    );
}
