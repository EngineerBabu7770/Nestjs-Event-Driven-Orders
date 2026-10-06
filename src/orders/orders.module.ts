import { Module } from "@nestjs/common";
import { OrdersController } from "./orders.controller.js";
import { OrdersService } from "./orders.service.js";
import { QueuesModule } from "../queues/queues.module.js";


@Module({
    imports:[QueuesModule],
    providers:[OrdersService],
    controllers:[OrdersController],
    exports:[OrdersService],
})

export class OrdersModule {}

