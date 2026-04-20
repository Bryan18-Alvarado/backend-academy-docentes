import { Controller, ParseIntPipe } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateDocenteDto } from '../dto/create-docente.dto';
import { UpdateDocenteDto } from '../dto/update-docente.dto';
import { DocentesService } from '../service/docentes.service';

@Controller('docentes')
export class DocentesController {
  constructor(private readonly docentesService: DocentesService) {}

  @MessagePattern({ cmd: 'get_all_teacher' })
  async getAll() {
    const docentes = await this.docentesService.getAll();

    const datos = {
      data: docentes,
      count: docentes.length,
    };

    return datos;
  }

  @MessagePattern({ cmd: 'get_one_teacher' })
  getOne(@Payload(ParseIntPipe) id: number) {
    return this.docentesService.getOne(id);
  }

  @MessagePattern({ cmd: 'create_teacher' })
  async create(@Payload() docenteDto: CreateDocenteDto) {
    const docente = await this.docentesService.create(docenteDto);

    const datos = {
      data: docente,
      message: 'Docente creado correctamente',
    };

    return datos;
  }

  @MessagePattern({ cmd: 'update_teacher' })
  update(@Payload() payload: { id: number; updateDocente: UpdateDocenteDto }) {
    const { id, updateDocente } = payload;
    return this.docentesService.update(id, updateDocente);
  }

  @MessagePattern({ cmd: 'remove_teacher' })
  remove(@Payload(ParseIntPipe) id: number, payload: CreateDocenteDto) {
    return this.docentesService.delete(id, payload);
  }
}
