import { Injectable, Logger } from "@nestjs/common";
import {Redis} from "ioredis";
import { Inject } from "@nestjs/common";
import { REDIS_CLINET } from "../common/redis/redis.constant.js";



@Injectable()
export class IdempotencyService {

    constructor(@Inject(REDIS_CLINET) private readonly redis: Redis) {
    }

    async reserve(key: string, ttlSeconds: number ): Promise<boolean>{
        const result = await this.redis.set(key, '1', 'EX', ttlSeconds);
        return result === 'OK';
    }

    async release(key: string): Promise<void>{
        await this.redis.del(key);
    }
}