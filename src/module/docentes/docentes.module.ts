import { Module } from '@nestjs/common';
import { DocentesController } from './controller/docentes.controller';
import { DocentesService } from './service/docentes.service';

@Module({
  controllers: [DocentesController],
  providers: [DocentesService],
})
export class DocentesModule {}
