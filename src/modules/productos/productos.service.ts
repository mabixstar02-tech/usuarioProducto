import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './productos.entity';

@Injectable()
export class ProductosService {

    constructor(
        @InjectRepository(Producto)
        private productosRepository: Repository<Producto>
    ) {}

    async listarProducto(){
        let res = await this.productosRepository.find();
        return res;
    }

    async buscarProducto(id:any){
        let res = await this.productosRepository.findOneBy({
            id: Number(id)
        });

        if(!res){
            throw new NotFoundException('Producto no encontrado');
        }

        return res;
    }

    async crearProducto(datos:any){

    if(typeof datos.precio !== 'number' ||
       !Number.isFinite(datos.precio) ||
       datos.precio < 0 ||
       typeof datos.descripcion !== 'string' ||
       !datos.descripcion.trim() ||
       datos.descripcion.length > 100){

        throw new BadRequestException('Datos incorrectos');
    }

    let existe = await this.productosRepository.findOneBy({
        descripcion: datos.descripcion
    });

    if(existe){
        throw new ConflictException('El producto ya existe');
    }

    let res = this.productosRepository.create({
        precio: datos.precio,
        descripcion: datos.descripcion
    });

    return await this.productosRepository.save(res);
}

    async actualizarProducto(id:any,datos:any){

        await this.buscarProducto(id);

        if(typeof datos.precio !== 'number' ||
           !Number.isFinite(datos.precio) ||
           datos.precio < 0 ||
           typeof datos.descripcion !== 'string' ||
           !datos.descripcion.trim() ||
           datos.descripcion.length > 100){

            throw new BadRequestException('Datos incorrectos');
        }

        await this.productosRepository.update(Number(id), {
            precio: datos.precio,
            descripcion: datos.descripcion
        });

        return await this.buscarProducto(id);
    }

    async eliminarProducto(id:any){

        await this.buscarProducto(id);

        await this.productosRepository.delete(Number(id));
    }
}