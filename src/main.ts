import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as dotenv from 'dotenv';

async function bootstrap() {
  dotenv.config();
  const app = await NestFactory.create(AppModule, { cors: true });

  const config = new DocumentBuilder()
    .setTitle('Course Enrollment API')
    .setDescription('Demo app with relationships and TypeORM')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('courseApi', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Listening on ${port}`);
}

bootstrap();
