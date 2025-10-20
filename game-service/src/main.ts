import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: { origin: '*' } });
  app.setGlobalPrefix('v1/games');
  const config = new DocumentBuilder()
    .setTitle('Games Service')
    .setDescription('API for games service')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('v1/games/docs', app, document);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
