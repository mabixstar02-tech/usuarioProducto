import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('productos')
export class Producto {

    @PrimaryGeneratedColumn()
    id: number;

    @Column('decimal', { precision: 10, scale: 2, nullable: true })
    precio: number;

    @Column({ length: 100, nullable: true })
    descripcion: string;

}