import { Injectable, Logger } from "@nestjs/common";
import { Order } from "./entities/order.entity.js";
import { CreateOrderDto } from "./dto/create-order.dto.js";
import { ORDER_EVENTS } from "./events/order-events.constants.js";
import { OrderCreatedEvent } from "./events/order-created.event.js";
import { InjectQueue } from "@nestjs/bullmq";
import { QUEUE_NAMES } from "../queues/queues.constants.js";
import { Queue } from "bullmq";


const JOB_OPTIONS = {
    attempts: 3,
    backoff: {
        type: 'exponential',
        delay: 2000
    },
    removeOnComplete: 1000,
    removeOnFail: false
}

@Injectable()
export class OrdersService {

    private readonly logger = new Logger(OrdersService.name);
    private readonly orders: Order[] = [];

    // constructor( private readonly eventEmitter: EventEmitter2){}
    // constructor(@InjectQueue(QUEUE_NAMES.ORDER_EVENTS) private readonly orderEventsQueue:Queue){
        
    // }
     constructor(
        @InjectQueue(QUEUE_NAMES.ORDER_EVENTS) private readonly orderEventsQueue:Queue,
        @InjectQueue(QUEUE_NAMES.AUDIT_EVENTS) private readonly auditEventsQueue:Queue,
        @InjectQueue(QUEUE_NAMES.INVENTORY_EVENTS) private readonly inventoryEventsQueue:Queue,
        @InjectQueue(QUEUE_NAMES.NOTIFICATION_EVENTS) private readonly notificationEventsQueue:Queue,
        @InjectQueue(QUEUE_NAMES.PAYMENT_EVENTS) private readonly paymentEventsQueue:Queue
     ){
        
    }



    async create(dto: CreateOrderDto): Promise<Order> {
        const total = dto.items.reduce((sum,item)=>sum + (item.quantity * item.unitPrice),0);
        
        const order:Order = {
            id:crypto.randomUUID(),
            userId: dto.userId,
            items: dto.items,
            total,
            status: 'pending',
            createdAt: new Date(),
            updatedAt: new Date()
        };

        this.orders.push(order);

       

        this.logger.log(`Order ${order.id} created`);

        // this.eventEmitter.emit(
        //     ORDER_EVENTS.CREATED,
        //     new OrderCreatedEvent(
        //         order.id,
        //         order.userId,
        //         order.items,
        //         order.total,
        //         order.createdAt
        //     )
        // )

        const event =  new OrderCreatedEvent(
                order.id,
                order.userId,
                order.items,
                order.total,
                order.createdAt
            )

            await Promise.all([
                this.orderEventsQueue.add(ORDER_EVENTS.CREATED,event,JOB_OPTIONS),
                this.auditEventsQueue.add(ORDER_EVENTS.CREATED,event,JOB_OPTIONS),
                this.inventoryEventsQueue.add(ORDER_EVENTS.CREATED,event,JOB_OPTIONS),
                this.notificationEventsQueue.add(ORDER_EVENTS.CREATED,event,JOB_OPTIONS),
                this.paymentEventsQueue.add(ORDER_EVENTS.CREATED,event,JOB_OPTIONS),
            ])
            
        return order;
    }

    findOne(id:string): Order | undefined {
        return this.orders.find(order => order.id === id);
    }

    findAll():Order[]{
        return this.orders;
    }

    updateStatus(id:string, status: 'confirmed' | 'failed'):Order | null {
        const order = this.findOne(id);

        if(!order){
            return null;
        }

        order.status = status;
        order.updatedAt = new Date();

        this.logger.log(`Order ${order.id} status updated to ${status}`)

        return order;
    }
}