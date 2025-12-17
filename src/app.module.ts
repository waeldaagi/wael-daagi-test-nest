import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsineWaelDaagi } from './UsineWaelDaagi.entity';
import { UsineWaelDaagiModule } from './UsineWaelDaagi.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mongodb',
      host: 'localhost',
      port: 27017,
      database: 'UsineWaelDaagi',
      entities: [UsineWaelDaagi],
      synchronize: true,
      retryAttempts: 1,
    }),
    UsineWaelDaagiModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}