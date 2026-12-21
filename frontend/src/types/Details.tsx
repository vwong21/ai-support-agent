export type OrderType = "orderNumber" | "purchaseOrder" | "contractId";

export interface Details {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber?: string;
    orderType: OrderType;
    orderId: string;
    skus: string[];
    description: string;
    photos: File[];
}
