import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsineWaelDaagi } from './UsineWaelDaagi.entity';
import { UsineWaelDaagiService } from './UsineWaelDaagi.service';
import { UsineWaelDaagiController } from './UsineWaelDaagi.controller';

@Module({
  imports: [TypeOrmModule.forFeature([UsineWaelDaagi])],
  controllers: [UsineWaelDaagiController],
  providers: [UsineWaelDaagiService],
  exports: [UsineWaelDaagiService],
})
export class UsineWaelDaagiModule {}
