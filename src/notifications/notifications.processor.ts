import { Processor, WorkerHost } from "@nestjs/bullmq";
import { QUEUE_NAMES } from "../queues/queues.constants.js";
import { Logger } from "@nestjs/common";
import { Job } from "bullmq";
import { OrderCreatedEvent } from "../orders/events/order-created.event.js";




@Processor(QUEUE_NAMES.NOTIFICATION_EVENTS)
export class NotificationsProcessor extends WorkerHost{
 
    private readonly logger = new Logger(NotificationsProcessor.name);


    async process(job:Job<OrderCreatedEvent,void,string>):Promise<void>{
            this.logger.log(`Order Created Event Received: ${JSON.stringify(job.data)}`);
        this.logger.log("Processing Notifications for Order....");

    }
}