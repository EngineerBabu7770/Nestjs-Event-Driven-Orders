import { Logger } from "@nestjs/common";




const logger = new Logger('EventListenerError');

export async function safeListener(
    listenerName: string,
    eventName: string,
    fn: () => Promise<void> | void,
): Promise<void> {
    try {
        await fn();
    } catch (error) {
        logger.error(`Error in listener ${listenerName} for event ${eventName}`);
        logger.error(error);
    }
}

