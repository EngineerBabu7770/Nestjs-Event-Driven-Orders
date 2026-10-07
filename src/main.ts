import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { Logger, ValidationPipe } from '@nestjs/common';

async function bootstrap() {

  const logger = new Logger('Bootstrap');

  process.on('unhandledRejection',(reason) => {
    logger.error('Unhandled Rejection at: ', reason);
  })

  process.on('uncaughtException',(err) => {
    logger.error('Uncaught Exception at: ', err);
  })

  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist:true,
      forbidNonWhitelisted:true,
      transform:true
    })
  )
  
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
