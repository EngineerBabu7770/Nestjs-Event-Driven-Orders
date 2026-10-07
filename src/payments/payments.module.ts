import { Module } from "@nestjs/common";
import { PaymentGatewayService } from "./payments-gateway.service.js";
import { PaymentProcessor } from "./payment.processor.js";
import { IdempotencyService } from "./idempotency.service.js";
import { RedisModule } from "../common/redis/redis.module.js";



@Module({
    providers:[PaymentGatewayService, PaymentProcessor, IdempotencyService],
    exports:[PaymentGatewayService, PaymentProcessor],
    imports:[RedisModule]
})

export class PaymentsModule {}