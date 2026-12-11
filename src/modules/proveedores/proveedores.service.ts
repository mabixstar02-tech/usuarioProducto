import { Injectable } from '@nestjs/common';
import { conexion } from '../../db/db';

@Injectable()
export class ProveedoresService {

    async listarProveedor(){
        let res = await conexion.execute(
            'SELECT * FROM proveedores'
        )
        return res[0]
    }

    async buscarProveedor(id:any){
        let res = await conexion.execute(
            'SELECT * FROM proveedores WHERE id=?',
            [id]
        )
        return res[0]
    }

    async crearProveedor(datos:any){
        let res = await conexion.execute(
            'INSERT INTO proveedores(nombre,direccion,telefono) VALUES (?,?,?)',
            [datos.nombre,datos.direccion,datos.telefono]
        )
        return res[0]
    }

    async actualizarProveedor(id:any,datos:any){
        let res = await conexion.execute(
            'UPDATE proveedores SET nombre=?,direccion=?,telefono=? WHERE id=?',
            [datos.nombre,datos.direccion,datos.telefono,id]
        )
        return res[0]
    }

    async eliminarProveedor(id:any){
        let res = await conexion.execute(
            'DELETE FROM proveedores WHERE id=?',
            [id]
        )
        return res[0]
    }
}