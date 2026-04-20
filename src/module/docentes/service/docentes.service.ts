import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { CreateDocenteDto } from '../dto/create-docente.dto';
import { UpdateDocenteDto } from '../dto/update-docente.dto';
import { Docente } from '../entities/docente.entity';

@Injectable()
export class DocentesService {
  constructor(
    @InjectRepository(Docente)
    private readonly docenteRepository: Repository<Docente>,
    private readonly dataSource: DataSource,
  ) {}

  async getAll() {
    const rows = this.dataSource
      .getRepository(Docente)
      .createQueryBuilder('docentes');

    return await rows.getMany();
  }

  async getOne(id: number) {
    const row = await this.docenteRepository.findOne({ where: { id: id } });

    if (!row) {
      throw new NotFoundException(`Docente with id ${id} not found`);
    }

    return row;
  }

  async create(docenteDto: CreateDocenteDto) {
    try {
      const docente = this.docenteRepository.create(docenteDto);
      return await this.docenteRepository.save(docente);
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async update(id: number, docenteDto: UpdateDocenteDto) {
    const docente = await this.getOne(id);

    const mergeData = this.docenteRepository.merge(docente, docenteDto);

    return await this.docenteRepository.save(mergeData);
  }

  async delete(id: number, payload: CreateDocenteDto) {
    const row = await this.getOne(id);

    const mergeData = this.docenteRepository.merge(row, payload);

    const updateData = await this.docenteRepository.save(mergeData);

    await this.docenteRepository.remove(updateData);

    return row;
  }
}
