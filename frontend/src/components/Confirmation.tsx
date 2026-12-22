import type { ConfirmationDetails } from "../types/ConfirmationDetails";

interface ConfirmationProps {
    confirmationDetails?: ConfirmationDetails;
}

export function Confirmation({ confirmationDetails }: ConfirmationProps) {
    return <div className={"fade-in"}></div>;
}
