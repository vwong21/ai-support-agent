interface ChatSessionProps {
    className?: string;
}

export function ChatSession({ className = "" }: ChatSessionProps) {
    return <section className={className}></section>;
}
