import { Global, Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { REDIS_CLINET } from "./redis.constant.js";
import {Redis} from 'ioredis';


@Global()
@Module({
    imports:[ConfigModule.forRoot()],
    exports:[REDIS_CLINET],
    providers:[{provide:REDIS_CLINET,inject:[ConfigService],useFactory:(config: ConfigService)=>{
        return new Redis({
            host:config.get<string>('REDIS_HOST', 'localhost'),
            port:config.get<number>('REDIS_PORT', 6379),
        })
    }}]
})

export class RedisModule {}