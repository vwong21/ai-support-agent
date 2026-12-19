export function DetailsForm() {
    return (
        <form className="details-container">
            <div className={"customer-name"}>
                <div className={"first-name"}>
                    <label htmlFor="first-name-input">First name</label>
                    <input type="text" className={"first-name-input"}></input>
                </div>
                <div className={"last-name"}>
                    <label htmlFor="last-name-input">Last name</label>
                    <input type="text" className={"last-name-input"}></input>
                </div>
            </div>
            <div className={"email-container"}>
                <div className={"email"}>
                    <label htmlFor="email-input">Email</label>
                    <input type="text" className={"email-input"} />
                </div>
            </div>
            <div className={"phone-container"}>
                <label htmlFor="phone-input">Phone Number</label>
                <input type="text" className="phone-input" />
            </div>
            <div className={"order-details-container"}>
                <div className={"order-type"}>
                    <label htmlFor="order-type">Order Type</label>
                    <select
                        name="orderType"
                        id="order-type"
                        className={"order-type"}
                    >
                        <option value="orderNumber">Order Number</option>
                        <option value="purchaseOrder">Purchase Order</option>
                        <option value="contractId">Contract ID</option>
                    </select>
                </div>
                <div className={"order-id"}>
                    <label htmlFor="order-id-input">Order ID</label>
                    <input type="text" className={"order-id-input"} />
                </div>
            </div>
            <div className={"skus-container"}>
                <label htmlFor="skus-input">
                    Item SKUs &lpar;leave blank for the whole order&rpar;
                </label>
                <input type="text" className="skus-input" />
            </div>
            <div className={"description-container"}>
                <label htmlFor="description-input">
                    Short description of the issue
                </label>
                <input type="text" className="description-input" />
            </div>
            <div className={"documents-container"}></div>
            <div className={"submit-container"}></div>
        </form>
    );
}
