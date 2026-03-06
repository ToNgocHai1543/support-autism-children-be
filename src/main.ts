import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Logger } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const globalPrefix = 'api';
  app.setGlobalPrefix(globalPrefix);

  // Phục vụ static files từ thư mục media
  app.useStaticAssets(join(__dirname, '..', 'media_emotion'), {
    prefix: '/media_emotion',
  });
  app.useStaticAssets(join(__dirname, '..', 'media_question'), {
    prefix: '/media_question',
  });

  app.enableCors({
    origin: 'http://localhost:8080', // FE dev
    credentials: true,
  });
  const config = new DocumentBuilder()
    .setTitle('HMI Project')
    .setDescription('API Description for HMI Project')
    .setVersion('1.0')
    .addTag('hmi')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, documentFactory);
  const port = process.env.PORT || 3000;
  await app.listen(port, '0.0.0.0');
  Logger.log(
    `Application is running on: http://localhost:${port}/${globalPrefix}`,
  );
  Logger.log(`Swagger available at: http://localhost:${port}/swagger`);
}
void bootstrap();
