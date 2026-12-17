import { useState } from "react";
import "./App.css";
import { ChatSession } from "./components/ChatSession";
import { Title } from "./components/Title";
import { UserInput } from "./components/UserInput";

function App() {
    const [messages, setMessages] = useState<string[]>([]);
    const onSend = (value: string) => {
        setMessages((prev) => [...prev, value]);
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
