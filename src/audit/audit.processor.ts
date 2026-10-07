import { Processor, WorkerHost } from "@nestjs/bullmq";
import { QUEUE_NAMES } from "../queues/queues.constants.js";
import { Logger } from "@nestjs/common";
import { Job } from "bullmq";
import { OrderCreatedEvent } from "../orders/events/order-created.event.js";
import { AuditLogEntry } from "./audit-log.entry.js";




@Processor(QUEUE_NAMES.AUDIT_EVENTS)
export class AuditProcessor extends WorkerHost {
    
    private readonly logger = new Logger(AuditProcessor.name);

    private readonly entries: AuditLogEntry[] = [];



    async process(job:Job<OrderCreatedEvent,void,string>):Promise<void>{
            const logEntry: AuditLogEntry = {
                       orderId: job.data.orderId,
                       eventNamespace: 'order',
                       capturedAt: new Date(),
                       summary: `Order created with id ${job.data.orderId}`,
                   };
                   this.entries.push(logEntry);
                   this.logger.log(`Audit entry recorded.`);
                   this.logger.log(`Audit: ${logEntry.summary}`);
    }
}