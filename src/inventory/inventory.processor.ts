

import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Logger } from "@nestjs/common";
import { Job } from "bullmq";
import { OrderCreatedEvent } from "../orders/events/order-created.event.js";
import { ORDER_EVENTS } from "../orders/events/order-events.constants.js";
import { QUEUE_NAMES } from "../queues/queues.constants.js";


@Processor(QUEUE_NAMES.INVENTORY_EVENTS,{
    stalledInterval:5000,
    // 
})
export class InventoryProcessor extends WorkerHost {

    private readonly logger = new Logger(InventoryProcessor.name);


    async process(job: Job<OrderCreatedEvent, void, string>): Promise<void> {
        if(job.name !== ORDER_EVENTS.CREATED){
            return;
        }


        const event = job.data;

      this.logger.log(`Order Created Event Received: ${JSON.stringify(event)}`);
        this.logger.log("Processing Inventory for Order....");
        this.logger.log(`Order Items: ${JSON.stringify(event.items)}`);

        
    }


    
}