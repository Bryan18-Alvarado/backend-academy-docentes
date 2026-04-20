import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DocentesController } from './controller/docentes.controller';
import { Docente } from './entities/docente.entity';
import { DocentesService } from './service/docentes.service';

@Module({
  imports: [TypeOrmModule.forFeature([Docente])],
  controllers: [DocentesController],
  providers: [DocentesService],
})
export class DocentesModule {}
