import { Processor, WorkerHost } from "@nestjs/bullmq";
import { QUEUE_NAMES } from "../queues/queues.constants.js";
import { Logger } from "@nestjs/common";
import { Job } from "bullmq";
import { OrderCreatedEvent } from "../orders/events/order-created.event.js";
import { PaymentGatewayService } from "./payments-gateway.service.js";
import { ORDER_EVENTS } from "../orders/events/order-events.constants.js";
import { IdempotencyService } from "./idempotency.service.js";




@Processor(QUEUE_NAMES.PAYMENT_EVENTS)
export class PaymentProcessor extends WorkerHost{
    private readonly logger = new Logger(PaymentProcessor.name);

    constructor(private readonly paymentGatewayService: PaymentGatewayService, private readonly idempotencyService: IdempotencyService){
        super();
    }


    async process(job:Job<OrderCreatedEvent,void,string>):Promise<void>{
        if(job.name !== ORDER_EVENTS.CREATED){
return;
        }

        this.logger.log(`Payment Job: ${job.id} attempt ${job.attemptsMade}`);

        if(!job.data){
            throw new Error(`Payment Job: ${job.id} has no data`);
        }
        
        const {orderId, total} = job.data;

        this.logger.log(`Order Created Event Received: ${JSON.stringify(job.data)}`);
        this.logger.log("Processing Payments for Order....");

        const idempotencyKey = `payment:${orderId}`;

        if(!await this.idempotencyService.reserve(idempotencyKey, 60*60*24)){
            this.logger.warn(`Payment for order ${orderId} is already being processed. Skipping.`);
            return;
        }

        try {
        const chargeRecord = await this.paymentGatewayService.charge(orderId, total);

        // TEMP CODE
        if(job.attemptsMade === 0){
            throw new Error("Failed to persist payment details, DB connection issue");
        }

        this.logger.log(`Charge Record: ${JSON.stringify(chargeRecord)}`);
        
    }catch(error){
        this.logger.error(`Payment Job: ${job.id} failed: ${error}`);
    }finally{
        await this.idempotencyService.release(idempotencyKey);
    }
    }
}