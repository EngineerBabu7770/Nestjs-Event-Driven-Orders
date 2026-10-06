import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { OrdersService } from "./orders.service.js";
import { CreateOrderDto } from "./dto/create-order.dto.js";


@Controller("orders")
export class OrdersController {
    
    constructor(
        private readonly ordersService: OrdersService,
    ) {}

    @Post()
    create(@Body() order: CreateOrderDto){
        return this.ordersService.create(order);
    }

    @Get()
    findAll(){
        return this.ordersService.findAll();
    }

    @Get(":id")
    findOne(@Param("id") id:string){
        return this.ordersService.findOne(id);
    }

    @Patch(":id/:status")
    updateStatus(@Param("id") id:string, @Param("status") status:'confirmed'|'failed'){
        return this.ordersService.updateStatus(id,status);
    }
    
}