import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  const config = app.get(ConfigService);
  const port = config.get('PORT') ?? 3000;
  app.setGlobalPrefix('api');
  await app.listen(port);
  console.log(`Gas Station listening to port ${port}`);
}
bootstrap();
