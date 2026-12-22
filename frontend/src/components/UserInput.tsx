import { useState } from "react";
import type { SessionState } from "../types/SessionState";

interface UserInputProps {
    className?: string;
    onSend: (text: string) => void;
    state: SessionState;
}

export function UserInput({ className = "", onSend, state }: UserInputProps) {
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
                    disabled={state != "CHATTING"}
                />
                <button
                    className={"send-message-button"}
                    disabled={state != "CHATTING"}
                >
                    Send
                </button>
            </form>
        </section>
    );
}
