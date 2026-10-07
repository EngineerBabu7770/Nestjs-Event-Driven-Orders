import { Injectable, Logger } from "@nestjs/common";
import { AuditLogEntry } from "./audit-log.entry.js";
import { OnEvent } from "@nestjs/event-emitter";
import { OrderCreatedEvent } from "../orders/events/order-created.event.js";
import { safeListener } from "../common/utils/safe-listener.util.js";


@Injectable()
export class AuditListener{
    private readonly logger = new Logger(AuditListener.name);

    private readonly entries: AuditLogEntry[] = [];

    @OnEvent('order.*')
    async handleOrderNamespaceEvent(payload: OrderCreatedEvent): Promise<void>{
       safeListener(AuditListener.name,'order.*',async()=>{
        const logEntry: AuditLogEntry = {
            orderId: payload.orderId,
            eventNamespace: 'order',
            capturedAt: new Date(),
            summary: `Order created with id ${payload.orderId}`,
        };
        this.entries.push(logEntry);
        this.logger.log(`Audit entry recorded.`);
        this.logger.log(`Audit: ${logEntry.summary}`);
       })
    }

    findAll(): AuditLogEntry[] {
        return [...this.entries];
    }
}