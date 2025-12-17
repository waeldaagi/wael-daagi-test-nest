import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configuration de Swagger
  const config = new DocumentBuilder()
    .setTitle('Usine Wael Daagi API')
    .setDescription('API CRUD pour la gestion des usines')
    .setVersion('1.0')
    .addTag('Usine')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
  console.log(`Application running on http://localhost:${process.env.PORT ?? 3000}`);
  console.log(`Swagger UI available at http://localhost:${process.env.PORT ?? 3000}/api`);
}
bootstrap();
