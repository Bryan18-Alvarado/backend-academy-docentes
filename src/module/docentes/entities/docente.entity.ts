import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ schema: 'docentes', name: 'docente' })
export class Docente {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ type: 'varchar', nullable: false, length: 60 })
  nombres: string;

  @Column({ type: 'varchar', nullable: false, length: 60 })
  apellidos: string;

  @Column({ type: 'varchar', nullable: true, length: 40 })
  email: string;

  @Column({ type: 'text', nullable: true })
  direccion: string;

  @Column({ type: 'varchar', nullable: true, length: 30 })
  cedula: string;

  @Column({ type: 'varchar', nullable: true, length: 10 })
  telefono: string;

  @Column({ type: 'int4', nullable: false })
  sexo_id: number;

  @Column({ type: 'int4', nullable: false })
  etnia_id: number;

  @Column({ type: 'int4', nullable: false })
  cargo_id: number;

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  updated_at: Date;
}
