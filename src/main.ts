import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: true,
    credentials: true,
  });

  const config = new DocumentBuilder()
    .setTitle('ASG Coal Washery Managment API')
    .setDescription('This is the API for the ASG Coal platform')
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('ASG Coal Services')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  await app.listen(process.env.APP_PORT ?? 8000);
  console.log(`🚀 Server running on port ${process.env.APP_PORT}`);
}
bootstrap();
