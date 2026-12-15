import "./App.css";
import { ChatSession } from "./components/ChatSession";
import { Title } from "./components/Title";
import { UserInput } from "./components/UserInput";

function App() {
    return (
        <main className={"inter-font"}>
            <Title className={"title-container"} />
            <ChatSession className={"chat-session-container"} />
            <UserInput className={"user-input-container"} />
        </main>
    );
}

export default App;
