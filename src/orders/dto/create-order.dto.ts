import { Type } from "class-transformer";
import { ArrayNotEmpty, IsArray, IsEnum, IsNotEmpty, IsNumber, IsPositive, IsUUID, ValidateNested } from "class-validator";


export class CreateOrderDto {
    @IsNotEmpty()
    @IsUUID()
    userId:string;

    @IsArray()
    @ValidateNested({each:true})
    @ArrayNotEmpty()
    @Type(()=>OrderItemDto)
    items:OrderItemDto[]
}


export class OrderItemDto{
    @IsNotEmpty()
    @IsUUID()
    productId:number;

    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    quantity:number;

    @IsNotEmpty()
    @IsNumber()
    @IsPositive()
    unitPrice:number

}