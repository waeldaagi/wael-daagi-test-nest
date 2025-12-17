import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { UsineWaelDaagi } from './UsineWaelDaagi.entity';
import { CreateUsineWaelDaagiDto } from './dto/create-usine-wael-daagi.dto';
import { UpdateUsineWaelDaagiDto } from './dto/update-usine-wael-daagi.dto';

@Injectable()
export class UsineWaelDaagiService {
  constructor(
    @InjectRepository(UsineWaelDaagi)
    private readonly usineRepository: Repository<UsineWaelDaagi>,
  ) {}

  async create(createUsineDto: CreateUsineWaelDaagiDto): Promise<UsineWaelDaagi> {
    const usine = this.usineRepository.create(createUsineDto);
    return await this.usineRepository.save(usine);
  }

  async findAll(): Promise<UsineWaelDaagi[]> {
    return await this.usineRepository.find();
  }

  async findOne(id: string): Promise<UsineWaelDaagi> {
    const usine = await this.usineRepository.findOneBy({
      _id: new ObjectId(id),
    } as any);
    if (!usine) {
      throw new NotFoundException(`Usine with id ${id} not found`);
    }
    return usine;
  }

  async update(
    id: string,
    updateUsineDto: UpdateUsineWaelDaagiDto,
  ): Promise<UsineWaelDaagi> {
    await this.findOne(id);
    await this.usineRepository.update({ _id: new ObjectId(id) } as any, updateUsineDto);
    return await this.findOne(id);
  }

  async remove(id: string): Promise<{ message: string }> {
    await this.findOne(id);
    await this.usineRepository.delete({ _id: new ObjectId(id) } as any);
    return { message: `Usine with id ${id} has been deleted` };
  }
}
