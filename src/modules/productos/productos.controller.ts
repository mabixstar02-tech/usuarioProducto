import { Controller, Get, Post, Put, Delete, Body, Param, HttpCode, HttpStatus, ParseIntPipe } from '@nestjs/common';
import { ProductosService } from './productos.service';

@Controller('productos')
export class ProductosController {

    constructor(public productosService:ProductosService){}

    @Get()
    @HttpCode(HttpStatus.OK)
    listar(){
        return this.productosService.listarProducto()
    }

    @Get(':id')
    @HttpCode(HttpStatus.OK)
    buscar(@Param('id', ParseIntPipe) id:number){
        return this.productosService.buscarProducto(id)
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    crear(@Body() datos:any){
        return this.productosService.crearProducto(datos)
    }

    @Put(':id')
    @HttpCode(HttpStatus.OK)
    actualizar(@Param('id', ParseIntPipe) id:number,@Body() datos:any){
        return this.productosService.actualizarProducto(id,datos)
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async eliminar(@Param('id', ParseIntPipe) id:number){
        await this.productosService.eliminarProducto(id)
    }
}