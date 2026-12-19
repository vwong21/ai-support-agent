import { useState } from "react";
import "./App.css";
import { ChatSession } from "./components/ChatSession";
import { Title } from "./components/Title";
import { UserInput } from "./components/UserInput";
import type { Message } from "./types/Message";
import type { ChatResponse } from "./types/ChatResponse";
import axios from "axios";
import type { SessionState } from "./types/SessionState";

function App() {
    const startingMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        message: "Hi there! How can I help?",
    };

    const [messages, setMessages] = useState<Message[]>([startingMessage]);
    const [state, setState] = useState<SessionState>("CHATTING");

    const [chatId] = useState(() => crypto.randomUUID());

    const onSend = async (value: string) => {
        const userMessage: Message = {
            id: crypto.randomUUID(),
            role: "user",
            message: value,
        };
        setMessages((prev) => [...prev, userMessage]);

        try {
            const res = await axios.post<ChatResponse>(
                import.meta.env.VITE_CHAT_URL,
                { chatId, message: value },
            );

            const reply: Message = {
                id: crypto.randomUUID(),
                role: "assistant",
                message: res.data.reply,
            };
            setMessages((prev) => [...prev, reply]);
            setState(res.data.state);
        } catch {
            setMessages((prev) => [
                ...prev,
                {
                    id: crypto.randomUUID(),
                    role: "assistant",
                    message: "Sorry, something went wrong. Please try again.",
                },
            ]);
        }
    };

    return (
        <main className={"inter-font"}>
            <Title className={"title-container"} />
            <ChatSession
                className={"chat-session-container"}
                messages={messages}
                state={state}
            />
            <UserInput className={"user-input-container"} onSend={onSend} />
        </main>
    );
}

export default App;
