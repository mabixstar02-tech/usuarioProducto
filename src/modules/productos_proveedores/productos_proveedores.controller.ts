import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ProductosProveedoresService } from './productos_proveedores.service';

@Controller('productos_proveedores')
export class ProductosProveedoresController {

    constructor(public productosProveedoresService:ProductosProveedoresService){}

    @Get()
    listar(){
        return this.productosProveedoresService.listar()
    }

@Get('compras')
compras(){
    return this.productosProveedoresService.listarCompras()
}

@Get('totales')
totales(){
    return this.productosProveedoresService.totalProveedores()
}

    @Get('total/:id')
total(@Param('id') id:any){
    return this.productosProveedoresService.totalProveedor(id)
}

    @Post()
    crear(@Body() datos:any){
        return this.productosProveedoresService.crear(datos)
    }

    @Put(':id')
    actualizar(@Param('id') id:any,@Body() datos:any){
        return this.productosProveedoresService.actualizar(id,datos)
    }

    @Delete(':id')
    eliminar(@Param('id') id:any){
        return this.productosProveedoresService.eliminar(id)
    }
}