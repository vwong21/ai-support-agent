import { useState } from "react";

interface UserInputProps {
    className?: string;
    onSend: (text: string) => void;
}

export function UserInput({ className = "", onSend }: UserInputProps) {
    const [inputText, setInputText] = useState<string>("");
    return (
        <section className={className}>
            <div className={"input-container"}>
                <input
                    type="text"
                    className={"user-input"}
                    placeholder="Type your message"
                    onChange={(e) => setInputText(e.target.value)}
                    value={inputText}
                />
                <button
                    className={"send-message-button"}
                    onClick={() => onSend(inputText)}
                >
                    Send
                </button>
            </div>
        </section>
    );
}
