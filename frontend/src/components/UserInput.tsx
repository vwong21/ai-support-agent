interface UserInputProps {
    className?: string;
}

export function UserInput({ className = "" }: UserInputProps) {
    return (
        <section className={className}>
            <div className={"input-container"}>
                <input
                    type="text"
                    className={"user-input"}
                    placeholder="Type your message"
                />
                <button className={"send-message-button"}>Send</button>
            </div>
        </section>
    );
}
