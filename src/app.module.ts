import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ConfigModule } from '@nestjs/config';
import { OrdersModule } from './orders/orders.module.js';
import { InventoryModule } from './inventory/invetory.module.js';
import { NotificationsModule } from './notifications/notifications.module.js';
import { AuditModule } from './audit/audit.module.js';
import {BullModule} from "@nestjs/bullmq";
import { BullBoardModule } from '@bull-board/nestjs';
import {ExpressAdapter} from "@bull-board/express";
import { PaymentsModule } from './payments/payments.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
     isGlobal:true ,envFilePath: '.env'
    }),
   EventEmitterModule.forRoot({
    wildcard:true,
    delimiter: '.',
    maxListeners: 10,
    verboseMemoryLeak: true,
    ignoreErrors: false
   }),
   BullModule.forRoot({
    connection:{
      host:process.env.REDIS_HOST,
      port:Number(process.env.REDIS_PORT),
    }
   }),
   BullBoardModule.forRoot({
    route:"/queues",
    adapter: ExpressAdapter
   }),
   OrdersModule,
   InventoryModule,
   NotificationsModule,
   AuditModule,
   PaymentsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
