import { Module } from "@nestjs/common";
import { InvetoryListener } from "./invetory.listener.js";
import { InventoryProcessor } from "./inventory.processor.js";


@Module({
    providers: [InvetoryListener, InventoryProcessor],
})
export class InventoryModule { }