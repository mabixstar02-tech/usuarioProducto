import { Injectable } from '@nestjs/common';
import { conexion } from '../../db/db';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsuariosService {

    async listarUsuario(){
    let res = await conexion.execute(
        'SELECT id,nombre,apellido,correo,id_rol FROM usuarios'
    )
    return res[0]
}

    async buscarUsuario(id:number){
        let res = await conexion.execute(
            'SELECT id,nombre,apellido,correo,id_rol FROM usuarios WHERE id=?',
            [id]
        )
        return res[0]
    }

    async crearUsuario(datos:any){
        let password = await bcrypt.hash(datos.password,10)

        let res = await conexion.execute(
            'INSERT INTO usuarios(nombre,apellido,correo,password,id_rol) VALUES (?,?,?,?,?)',
            [datos.nombre,datos.apellido,datos.correo,password,datos.id_rol]
        )
        return res[0]
    }

    async actualizarUsuario(id:any,datos:any){
        let res = await conexion.execute(
            'UPDATE usuarios SET nombre=?,apellido=?,correo=?,id_rol=? WHERE id=?',
            [datos.nombre,datos.apellido,datos.correo,datos.id_rol,id]
        )
        return res[0]
    }

    async eliminarUsuario(id:any){
        let res = await conexion.execute(
            'DELETE FROM usuarios WHERE id=?',
            [id]
        )
        return res[0]
    }
}