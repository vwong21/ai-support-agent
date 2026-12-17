import { useEffect, useState } from "react";
import "./App.css";
import { ChatSession } from "./components/ChatSession";
import { Title } from "./components/Title";
import { UserInput } from "./components/UserInput";
import type { Message } from "./types/Message";

function App() {
    const startingMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        message: "Hi there! How can I help?",
    };
    const [messages, setMessages] = useState<Message[]>([startingMessage]);
    const onSend = (value: string) => {
        const newMessage: Message = {
            id: crypto.randomUUID(),
            role: "assistant",
            message: value,
        };
        setMessages((prev) => [...prev, newMessage]);
    };

    return (
        <main className={"inter-font"}>
            <Title className={"title-container"} />
            <ChatSession
                className={"chat-session-container"}
                messages={messages}
            />
            <UserInput className={"user-input-container"} onSend={onSend} />
        </main>
    );
}

export default App;
