export interface DetailsRequestBody {
    chatId: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber?: string;
    contractId?: string;
    purchaseOrder?: string;
    orderNumber?: string;
    skus: string[];
    description: string;
    photos: string[];
}
