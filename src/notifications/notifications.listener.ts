import { Injectable, Logger } from "@nestjs/common";
import { OrderCreatedEvent } from "../orders/events/order-created.event.js";
import { ORDER_EVENTS } from "../orders/events/order-events.constants.js";
import { OnEvent } from "@nestjs/event-emitter";
import { safeListener } from "../common/utils/safe-listener.util.js";



@Injectable()
export class NotificationsListener  {

    private readonly logger = new Logger(NotificationsListener.name);

    @OnEvent(ORDER_EVENTS.CREATED)
    async handleOrderCreated(payload: OrderCreatedEvent): Promise<void> {
        safeListener(NotificationsListener.name,ORDER_EVENTS.CREATED,async()=>{
            this.logger.log(`Order Created Event Received: ${JSON.stringify(payload)}`);
        this.logger.log("Processing Notifications for Order....");
    })
    }
    

}