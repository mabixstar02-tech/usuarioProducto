import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ProveedoresService } from './proveedores.service';

@Controller('proveedores')
export class ProveedoresController {

    constructor(public proveedoresService:ProveedoresService){}

    @Get()
    listar(){
        return this.proveedoresService.listarProveedor()
    }

    @Get(':id')
    buscar(@Param('id') id:any){
        return this.proveedoresService.buscarProveedor(id)
    }

    @Post()
    crear(@Body() datos:any){
        return this.proveedoresService.crearProveedor(datos)
    }

    @Put(':id')
    actualizar(@Param('id') id:any,@Body() datos:any){
        return this.proveedoresService.actualizarProveedor(id,datos)
    }

    @Delete(':id')
    eliminar(@Param('id') id:any){
        return this.proveedoresService.eliminarProveedor(id)
    }
}