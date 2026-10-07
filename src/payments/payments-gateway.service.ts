import { Injectable, Logger } from "@nestjs/common";




export interface ChargeRecord {
    transactionId: string;
    orderId: string;
    amount: number;
    chargeAt: Date;
}

@Injectable()
export class PaymentGatewayService {
    private readonly logger = new Logger(PaymentGatewayService.name);

    private readonly chargeRecords: ChargeRecord[] = [];



    async charge(orderId:string, amount:number):Promise<ChargeRecord>{
        const transactionId = `txn_${Date.now()}`;
        
        this.logger.log(`Charging ${amount} for order ${orderId} with transaction ${transactionId}`);
        this.logger.log(`Payment Gateway Processing...`);

        await new Promise((resolve)=> setTimeout(resolve,500));
        
        this.logger.log(`Payment processed successfully`);

        const chargeRecord: ChargeRecord = {
            transactionId,
            orderId,
            amount,
            chargeAt: new Date(),
        }

        this.chargeRecords.push(chargeRecord);
        this.logger.log(`Charge Record Saved: ${JSON.stringify(chargeRecord)}`);

        return chargeRecord;
    }


    findAll():ChargeRecord[] {
        return this.chargeRecords;
    }

    findChargesForOrder(orderId:string):ChargeRecord[] {
        return this.chargeRecords.filter(record => record.orderId === orderId);
    }

    
}