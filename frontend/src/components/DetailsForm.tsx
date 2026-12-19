import "../App.css";

export function DetailsForm() {
    return (
        <div className={"form-container fade-in"}>
            <form className="details-container chat-bubble">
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
                        />
                    </div>
                </div>
                <div className={"skus-container"}>
                    <label htmlFor="skus-input" className="form-label">
                        Item SKUs (leave blank for the whole order)
                    </label>
                    <input id="skus-input" type="text" className="form-input" />
                </div>
                <div className={"description-container"}>
                    <label htmlFor="description-input" className="form-label">
                        Short description of the issue
                    </label>
                    <textarea
                        id="description-input"
                        rows={3}
                        className="form-input"
                    />
                </div>
                <div className={"documents-container"}></div>
                <div className={"submit-container"}></div>
            </form>
        </div>
    );
}
