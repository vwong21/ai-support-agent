import { useState } from "react";

interface UserInputProps {
    className?: string;
    onSend: (text: string) => void;
}

export function UserInput({ className = "", onSend }: UserInputProps) {
    const [inputText, setInputText] = useState<string>("");

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const trimmed = inputText.trim();
        if (!trimmed) return;
        onSend(trimmed);
        setInputText("");
    };
    return (
        <section className={className}>
            <form className={"input-container"} onSubmit={handleSubmit}>
                <input
                    type="text"
                    className={"user-input"}
                    placeholder="Type your message"
                    onChange={(e) => setInputText(e.target.value)}
                    value={inputText}
                />
                <button className={"send-message-button"}>Send</button>
            </form>
        </section>
    );
}
