import { OrderItemDto } from "../dto/create-order.dto.js";


export type OrderStatus = 'pending' | 'confirmed' | 'failed';

export class Order {

    id:string;
    userId:string;
    status:OrderStatus;
    createdAt:Date;
    updatedAt:Date;
    items: OrderItemDto[];
    total: number;
}