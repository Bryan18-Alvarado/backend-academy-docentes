import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ schema: 'docentes', name: 'docente' })
export class Docente {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 60 })
  nombres: string;

  @Column({ type: 'varchar', length: 60 })
  apellidos: string;

  @Column({ type: 'varchar', length: 40 })
  email: string;

  @Column({ type: 'varchar' })
  direccion: string;

  @Column({ type: 'varchar', length: 30 })
  cedula: string;

  @Column({ type: 'varchar', length: 10 })
  telefono: string;

  // etnia_id: number;

  // cargo_id: number;

  // sexo_id: number;

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  updated_at: Date;
}
