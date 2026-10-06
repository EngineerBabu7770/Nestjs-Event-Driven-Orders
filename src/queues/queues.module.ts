import { BullModule } from "@nestjs/bullmq";
import { Module } from "@nestjs/common";
import { QUEUE_NAMES } from "./queues.constants.js";
import {BullMQAdapter} from "@bull-board/api/bullMQAdapter";
import {BullBoardModule} from "@bull-board/nestjs";



@Module({
    imports:[
        BullModule.registerQueue(
            {
            name: QUEUE_NAMES.ORDER_EVENTS,
        },
         {
            name: QUEUE_NAMES.AUDIT_EVENTS,
        },
         {
            name: QUEUE_NAMES.INVENTORY_EVENTS,
        },
         {
            name: QUEUE_NAMES.NOTIFICATION_EVENTS,
        },
        {
            name: QUEUE_NAMES.PAYMENT_EVENTS,
        }
    ),
        BullBoardModule.forFeature(
            {
            name: QUEUE_NAMES.ORDER_EVENTS,
            adapter: BullMQAdapter
        },
        {
            name: QUEUE_NAMES.AUDIT_EVENTS,
            adapter: BullMQAdapter
        },
        {
            name: QUEUE_NAMES.INVENTORY_EVENTS,
            adapter: BullMQAdapter
        },
        {
            name: QUEUE_NAMES.NOTIFICATION_EVENTS,
            adapter: BullMQAdapter
        },
        {
            name: QUEUE_NAMES.PAYMENT_EVENTS,
            adapter: BullMQAdapter
        }
    )
    ],
    exports:[BullModule]
})

export class QueuesModule {}