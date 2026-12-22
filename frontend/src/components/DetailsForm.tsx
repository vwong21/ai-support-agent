import { useRef, useState, type SubmitEvent } from "react";
import "../App.css";
import type { OrderType, Details } from "../types/Details";

interface DetailsFormProps {
    onSubmit: (details: Details) => void;
    submitting: boolean;
    missingDetails: string[];
}

export function DetailsForm({
    onSubmit,
    submitting,
    missingDetails,
}: DetailsFormProps) {
    const [firstName, setFirstName] = useState<string>("");
    const [lastName, setLastName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [phone, setPhone] = useState<string>("");
    const [orderType, setOrderType] = useState<OrderType>("orderNumber");
    const [orderId, setOrderId] = useState<string>("");
    const [skus, setSkus] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [photos, setPhotos] = useState<File[]>([]);
    const documentsInputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit({
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: email.trim(),
            phoneNumber: phone.trim() || undefined,
            orderType,
            orderId: orderId.trim(),
            skus: skus.split(/[\s,]+/).filter(Boolean),
            description: description.trim(),
            photos,
        });
    };

    return (
        <div className={"form-container fade-in"}>
            <form
                className="details-container chat-bubble"
                onSubmit={handleSubmit}
            >
                <div className={"customer-name"}>
                    <div className={"first-name"}>
                        <label
                            htmlFor="first-name-input"
                            className="form-label"
                        >
                            First name
                        </label>
                        <input
                            id="first-name-input"
                            type="text"
                            autoComplete="given-name"
                            className="form-input"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                        />
                    </div>
                    <div className={"last-name"}>
                        <label htmlFor="last-name-input" className="form-label">
                            Last name
                        </label>
                        <input
                            id="last-name-input"
                            type="text"
                            autoComplete="family-name"
                            className="form-input"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                        />
                    </div>
                </div>
                <div className={"email-container"}>
                    <div className={"email"}>
                        <label htmlFor="email-input" className="form-label">
                            Email
                        </label>
                        <input
                            id="email-input"
                            type="email"
                            autoComplete="email"
                            className="form-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                </div>
                <div className={"phone-container"}>
                    <label htmlFor="phone-input" className="form-label">
                        Phone number (optional)
                    </label>
                    <input
                        id="phone-input"
                        type="tel"
                        autoComplete="tel"
                        className="form-input"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />
                </div>
                <div className={"order-details-container"}>
                    <div className={"order-type-field"}>
                        <label htmlFor="order-type" className="form-label">
                            Order type
                        </label>
                        <select
                            id="order-type"
                            name="orderType"
                            className="form-input"
                            value={orderType}
                            onChange={(e) => {
                                const value = e.target.value;
                                if (
                                    value === "orderNumber" ||
                                    value === "purchaseOrder" ||
                                    value === "contractId"
                                ) {
                                    setOrderType(value);
                                }
                            }}
                        >
                            <option value="orderNumber">Order number</option>
                            <option value="purchaseOrder">
                                Purchase order
                            </option>
                            <option value="contractId">Contract ID</option>
                        </select>
                    </div>
                    <div className={"order-id"}>
                        <label htmlFor="order-id-input" className="form-label">
                            Order ID
                        </label>
                        <input
                            id="order-id-input"
                            type="text"
                            className="form-input"
                            value={orderId}
                            onChange={(e) => setOrderId(e.target.value)}
                        />
                    </div>
                </div>
                <div className={"skus-container"}>
                    <label htmlFor="skus-input" className="form-label">
                        Item SKUs (leave blank for the whole order)
                    </label>
                    <input
                        id="skus-input"
                        type="text"
                        className="form-input"
                        value={skus}
                        onChange={(e) => setSkus(e.target.value)}
                    />
                </div>
                <div className={"description-container"}>
                    <label htmlFor="description-input" className="form-label">
                        Short description of the issue
                    </label>
                    <textarea
                        id="description-input"
                        rows={3}
                        className="form-input"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>
                <div className={"documents-container"}>
                    <input
                        ref={documentsInputRef}
                        id="documents-input"
                        type="file"
                        accept="image/jpeg,image/png"
                        multiple
                        hidden
                        onChange={(e) =>
                            setPhotos(Array.from(e.target.files ?? []))
                        }
                    />
                    <button
                        type="button"
                        onClick={() => documentsInputRef.current?.click()}
                        className={"add-photos-button"}
                    >
                        Add photos (optional)
                    </button>
                    {photos.length > 0 && (
                        <ul className={"file-list"}>
                            {photos.map((photo) => (
                                <li key={`${photo.name}-${photo.lastModified}`}>
                                    {photo.name}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={submitting}
                    className={"submit-button"}
                >
                    {submitting ? "Submitting..." : "Submit details"}
                </button>
                {missingDetails.length > 0 && (
                    <div className={"missing-details"}>
                        <p>Please review the following missing fields:</p>
                        <p>{missingDetails.join(", ")}</p>
                    </div>
                )}
            </form>
        </div>
    );
}
