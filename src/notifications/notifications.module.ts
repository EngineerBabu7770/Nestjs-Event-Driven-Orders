import { Module } from "@nestjs/common";
import { NotificationsListener } from "./notifications.listener.js";
import { NotificationsProcessor } from "./notifications.processor.js";

@Module({
    providers:[NotificationsListener, NotificationsProcessor]
})

export class NotificationsModule {}