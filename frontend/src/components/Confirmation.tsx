import { useState, type ReactNode, type SubmitEvent } from "react";
import "../App.css";
import type { ConfirmationDetails } from "../types/ConfirmationDetails";
import type { OrderType } from "../types/Details";

type Field = "name" | "email" | "phone" | "order" | "skus" | "description";

interface Draft {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    orderType: OrderType;
    orderId: string;
    skus: string;
    description: string;
}

interface ConfirmationProps {
    confirmationDetails: ConfirmationDetails;
    submitting: boolean;
    onConfirm: (
        confirmed: boolean,
        corrected?: Record<string, unknown>,
    ) => void;
}

const ORDER_LABELS: Record<OrderType, string> = {
    orderNumber: "Order number",
    purchaseOrder: "Purchase order",
    contractId: "Contract ID",
};

// the backend sends all three order fields, only one has a value
function savedOrderType(d: ConfirmationDetails): OrderType {
    if (d.contractId) return "contractId";
    if (d.purchaseOrder) return "purchaseOrder";
    return "orderNumber";
}

function savedOrderId(d: ConfirmationDetails): string {
    return d.contractId || d.purchaseOrder || d.orderNumber;
}

const parseSkus = (value: string) => value.split(/[\s,]+/).filter(Boolean);

interface RowProps {
    label: string;
    value: string;
    editing: boolean;
    disabled: boolean;
    onEdit: () => void;
    onSave: (e: SubmitEvent<HTMLFormElement>) => void;
    onCancel: () => void;
    children: ReactNode; // the inputs shown while this row is being edited
}

function Row({
    label,
    value,
    editing,
    disabled,
    onEdit,
    onSave,
    onCancel,
    children,
}: RowProps) {
    if (!editing) {
        return (
            <div className={"summary-row"}>
                <span className={"summary-label"}>{label}</span>
                <span className={"summary-value"}>{value}</span>
                <button
                    type="button"
                    className={"summary-edit"}
                    disabled={disabled}
                    onClick={onEdit}
                >
                    Edit
                </button>
            </div>
        );
    }
    return (
        <form className={"summary-row editing"} onSubmit={onSave}>
            <span className={"summary-label"}>{label}</span>
            <div className={"summary-editor"}>{children}</div>
            <div className={"summary-actions"}>
                <button type="submit" className={"summary-edit"}>
                    Save
                </button>
                <button
                    type="button"
                    className={"summary-edit"}
                    onClick={onCancel}
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}

export function Confirmation({
    confirmationDetails: saved,
    submitting,
    onConfirm,
}: ConfirmationProps) {
    const [editing, setEditing] = useState<Field | null>(null);
    const [draft, setDraft] = useState<Draft>({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        orderType: "orderNumber",
        orderId: "",
        skus: "",
        description: "",
    });

    const orderType = savedOrderType(saved);
    const orderId = savedOrderId(saved);

    const startEdit = (field: Field) => {
        setDraft({
            firstName: saved.firstName,
            lastName: saved.lastName,
            email: saved.email,
            phoneNumber: saved.phoneNumber,
            orderType,
            orderId,
            skus: saved.skus.join(", "),
            description: saved.description,
        });
        setEditing(field);
    };

    const setField = <K extends keyof Draft>(key: K, value: Draft[K]) =>
        setDraft((prev) => ({ ...prev, [key]: value }));

    // each Save sends its own correction, then closes the row
    const save =
        (corrected: Record<string, unknown>) =>
        (e: SubmitEvent<HTMLFormElement>) => {
            e.preventDefault();
            onConfirm(false, corrected);
            setEditing(null);
        };

    const locked = submitting || editing !== null;
    const rowProps = (field: Field) => ({
        editing: editing === field,
        disabled: locked,
        onEdit: () => startEdit(field),
        onCancel: () => setEditing(null),
    });

    return (
        <div className={"form-container fade-in"}>
            <div className={"summary-card"}>
                <Row
                    label="Name"
                    value={`${saved.firstName} ${saved.lastName}`}
                    {...rowProps("name")}
                    onSave={save({
                        firstName: draft.firstName.trim(),
                        lastName: draft.lastName.trim(),
                    })}
                >
                    <input
                        aria-label="First name"
                        className="form-input"
                        required
                        value={draft.firstName}
                        onChange={(e) => setField("firstName", e.target.value)}
                    />
                    <input
                        aria-label="Last name"
                        className="form-input"
                        required
                        value={draft.lastName}
                        onChange={(e) => setField("lastName", e.target.value)}
                    />
                </Row>

                <Row
                    label="Email"
                    value={saved.email}
                    {...rowProps("email")}
                    onSave={save({ email: draft.email.trim() })}
                >
                    <input
                        aria-label="Email"
                        type="email"
                        className="form-input"
                        required
                        value={draft.email}
                        onChange={(e) => setField("email", e.target.value)}
                    />
                </Row>

                <Row
                    label="Phone"
                    value={saved.phoneNumber || "Not provided"}
                    {...rowProps("phone")}
                    onSave={save({ phoneNumber: draft.phoneNumber.trim() })}
                >
                    <input
                        aria-label="Phone number"
                        type="tel"
                        className="form-input"
                        value={draft.phoneNumber}
                        onChange={(e) =>
                            setField("phoneNumber", e.target.value)
                        }
                    />
                </Row>

                <Row
                    label={ORDER_LABELS[orderType]}
                    value={orderId}
                    {...rowProps("order")}
                    onSave={save({
                        // send all three so switching type clears the old one
                        contractId:
                            draft.orderType === "contractId"
                                ? draft.orderId.trim()
                                : "",
                        purchaseOrder:
                            draft.orderType === "purchaseOrder"
                                ? draft.orderId.trim()
                                : "",
                        orderNumber:
                            draft.orderType === "orderNumber"
                                ? draft.orderId.trim()
                                : "",
                    })}
                >
                    <select
                        aria-label="Order type"
                        className="form-input"
                        value={draft.orderType}
                        onChange={(e) =>
                            setField("orderType", e.target.value as OrderType)
                        }
                    >
                        <option value="orderNumber">Order number</option>
                        <option value="purchaseOrder">Purchase order</option>
                        <option value="contractId">Contract ID</option>
                    </select>
                    <input
                        aria-label="Order ID"
                        className="form-input"
                        required
                        value={draft.orderId}
                        onChange={(e) => setField("orderId", e.target.value)}
                    />
                </Row>

                <Row
                    label="SKUs"
                    value={
                        saved.skus.length
                            ? saved.skus.join(", ")
                            : "Whole order"
                    }
                    {...rowProps("skus")}
                    onSave={save({ skus: parseSkus(draft.skus) })}
                >
                    <input
                        aria-label="SKUs (leave blank for the whole order)"
                        placeholder="Leave blank for the whole order"
                        className="form-input"
                        value={draft.skus}
                        onChange={(e) => setField("skus", e.target.value)}
                    />
                </Row>

                <Row
                    label="Description"
                    value={saved.description}
                    {...rowProps("description")}
                    onSave={save({ description: draft.description.trim() })}
                >
                    <textarea
                        aria-label="Description"
                        rows={3}
                        className="form-input"
                        required
                        value={draft.description}
                        onChange={(e) =>
                            setField("description", e.target.value)
                        }
                    />
                </Row>
            </div>

            <button
                type="button"
                className={"submit-button"}
                disabled={locked}
                onClick={() => onConfirm(true)}
            >
                {submitting ? "Submitting..." : "Confirm and submit"}
            </button>
        </div>
    );
}
