import { Module } from "@nestjs/common";
import { AuditListener } from "./audit.listener.js";
import { AuditProcessor } from "./audit.processor.js";

@Module({
    providers: [AuditListener, AuditProcessor],
    exports: [AuditListener, AuditProcessor],
})

export class AuditModule { }