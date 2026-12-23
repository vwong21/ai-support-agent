import { useState } from "react";
import "./App.css";
import { ChatSession } from "./components/ChatSession";
import { Title } from "./components/Title";
import { UserInput } from "./components/UserInput";
import type { Message } from "./types/Message";
import type { ChatResponse } from "./types/ChatResponse";
import axios from "axios";
import type { SessionState } from "./types/SessionState";
import type { DetailsRequestBody } from "./types/DetailsRequestBody";
import type { Details } from "./types/Details";
import type { ConfirmationDetails } from "./types/ConfirmationDetails";

const assistantMessage = (text: string): Message => ({
    id: crypto.randomUUID(),
    role: "assistant",
    message: text,
});

function toDetailsBody(
    chatId: string,
    d: Details,
    photoKeys: string[],
): DetailsRequestBody {
    const body: DetailsRequestBody = {
        chatId,
        firstName: d.firstName,
        lastName: d.lastName,
        email: d.email,
        phoneNumber: d.phoneNumber,
        skus: d.skus,
        description: d.description,
        photos: photoKeys,
    };
    body[d.orderType] = d.orderId; // contractId, purchaseOrder or orderNumber
    return body;
}

function App() {
    const [messages, setMessages] = useState<Message[]>([
        assistantMessage("Hi there! How can I help?"),
    ]);
    const [state, setState] = useState<SessionState>("CHATTING");
    const [submitting, setSubmitting] = useState(false);
    const [chatId] = useState(() => crypto.randomUUID());
    const [missingDetails, setMissingDetails] = useState<string[]>([]);
    const [confirmationDetails, setConfirmationDetails] =
        useState<ConfirmationDetails>();

    const onSend = async (value: string) => {
        setMessages((prev) => [
            ...prev,
            { id: crypto.randomUUID(), role: "user", message: value },
        ]);

        try {
            const res = await axios.post<ChatResponse>(
                import.meta.env.VITE_CHAT_URL,
                { chatId, message: value },
            );
            setMessages((prev) => [...prev, assistantMessage(res.data.reply)]);
            setState(res.data.state);
        } catch {
            setMessages((prev) => [
                ...prev,
                assistantMessage(
                    "Sorry, something went wrong. Please try again.",
                ),
            ]);
        }
    };

    async function uploadPhoto(file: File): Promise<string> {
        const form = new FormData();
        form.append("chatId", chatId);
        form.append("file", file);
        const res = await axios.post<{ key: string }>(
            import.meta.env.VITE_UPLOAD_URL,
            form,
        );
        return res.data.key;
    }

    const onDetailsSubmit = async (details: Details) => {
        setSubmitting(true);
        try {
            const photoKeys = await Promise.all(
                details.photos.map(uploadPhoto),
            );
            const res = await axios.post<ChatResponse>(
                import.meta.env.VITE_DETAILS_URL,
                toDetailsBody(chatId, details, photoKeys),
            );
            if (res.data.missingFields.length > 0) {
                setMissingDetails(res.data.missingFields);
            } else {
                setMessages((prev) => [
                    ...prev,
                    assistantMessage(res.data.reply),
                ]);
                setState(res.data.state);
                setConfirmationDetails(res.data.details);
                setMissingDetails([]);
            }
        } catch {
            setMessages((prev) => [
                ...prev,
                assistantMessage(
                    "Sorry, something went wrong. Please try again.",
                ),
            ]);
        } finally {
            setSubmitting(false);
        }
    };

    const onConfirm = async (
        confirmed: boolean,
        corrected?: Record<string, unknown>,
    ) => {
        setSubmitting(true);
        try {
            const res = await axios.post<ChatResponse>(
                import.meta.env.VITE_CONFIRMATION_URL,
                { chatId, confirmed, corrected },
            );
            setMessages((prev) => [...prev, assistantMessage(res.data.reply)]);
            setState(res.data.state);
            setConfirmationDetails(
                res.data.state === "CONFIRMATION"
                    ? res.data.details
                    : undefined,
            );
            if (res.data.state !== "CONFIRMATION") {
                setMissingDetails([]);
                setMessages((prev) => [
                    ...prev,
                    assistantMessage(
                        "Is there anything else I can help you with?",
                    ),
                ]);
            }
        } catch {
            setMessages((prev) => [
                ...prev,
                assistantMessage(
                    "Sorry, something went wrong. Please try again.",
                ),
            ]);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main className={"inter-font"}>
            <Title className={"title-container"} />
            <ChatSession
                className={"chat-session-container"}
                messages={messages}
                state={state}
                onDetailsSubmit={onDetailsSubmit}
                submitting={submitting}
                missingDetails={missingDetails}
                confirmationDetails={confirmationDetails}
                onConfirm={onConfirm}
            />
            <UserInput
                className={"user-input-container"}
                onSend={onSend}
                state={state}
            />
        </main>
    );
}

export default App;
