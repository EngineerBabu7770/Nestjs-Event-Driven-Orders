import { Injectable, Logger } from "@nestjs/common";
import { OnEvent } from "@nestjs/event-emitter";
import { ORDER_EVENTS } from "../orders/events/order-events.constants.js";
import { OrderCreatedEvent } from "../orders/events/order-created.event.js";
import { safeListener } from "../common/utils/safe-listener.util.js";



@Injectable()
export class InvetoryListener{

    private readonly logger = new Logger(InvetoryListener.name);

    @OnEvent(ORDER_EVENTS.CREATED)
    async handleOrderCreated(payload: OrderCreatedEvent): Promise<void> {
       await safeListener(InvetoryListener.name, ORDER_EVENTS.CREATED, async()=>{
         this.logger.log(`Order Created Event Received: ${JSON.stringify(payload)}`);
        this.logger.log("Processing Inventory for Order....");
        this.logger.log(`Order Items: ${JSON.stringify(payload.items)}`);

        throw new Error(`Inventry unreachable`)
       })
    }
    
}