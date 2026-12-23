import type { ConfirmationDetails } from "../types/ConfirmationDetails";
import type { Details } from "../types/Details";
import type { Message } from "../types/Message";
import type { SessionState } from "../types/SessionState";
import { Confirmation } from "./Confirmation";
import { DetailsForm } from "./DetailsForm";

interface ChatSessionProps {
    className?: string;
    messages: Message[];
    state: SessionState;
    onDetailsSubmit: (details: Details) => void;
    submitting: boolean;
    missingDetails: string[];
    confirmationDetails?: ConfirmationDetails;
    onConfirm: (
        confirmed: boolean,
        corrected?: Record<string, unknown>,
    ) => void;
}

export function ChatSession({
    className = "",
    messages,
    state,
    onDetailsSubmit,
    submitting,
    missingDetails,
    confirmationDetails,
    onConfirm,
}: ChatSessionProps) {
    return (
        <section className={className}>
            <div className={"messages-container"}>
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`chat-container ${message.role} fade-in`}
                    >
                        <div className={"chat-bubble"}>{message.message}</div>
                    </div>
                ))}
                {state === "COLLECTING" && (
                    <DetailsForm
                        onSubmit={onDetailsSubmit}
                        submitting={submitting}
                        missingDetails={missingDetails}
                    />
                )}
                {state === "CONFIRMATION" && confirmationDetails && (
                    <Confirmation
                        confirmationDetails={confirmationDetails}
                        submitting={submitting}
                        onConfirm={onConfirm}
                    />
                )}
            </div>
        </section>
    );
}
