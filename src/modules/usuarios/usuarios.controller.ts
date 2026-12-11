import { Controller, Get, Post, Put, Delete, Param, Body, HttpCode, HttpStatus, ForbiddenException, ConflictException } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';

@Controller('usuarios')
export class UsuariosController {

    constructor(public usuariosService:UsuariosService){}

    @Get()
    listar(){
        return this.usuariosService.listarUsuario()
    }

    @Get(':id')
    buscar(@Param('id') id:string){
        return this.usuariosService.buscarUsuario(Number(id))
    }

    @Post()
    crear(@Body() datos:any){

        if(datos.correo === 'admin@gmail.com'){
            throw new ConflictException('El correo ya se encuentra registrado')
        }

        return this.usuariosService.crearUsuario(datos)
    }

    @Put(':id')
    actualizar(@Param('id') id:any,@Body() datos:any){
        return this.usuariosService.actualizarUsuario(id,datos)
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async eliminar(@Param('id') id:any){

        if(Number(id) === 1){
            throw new ForbiddenException('No tienes permisos para eliminar este usuario')
        }

        await this.usuariosService.eliminarUsuario(id)
    }
}