import { Injectable } from '@nestjs/common';
import { conexion } from '../../db/db';

@Injectable()
export class ProductosProveedoresService {

    async listar(){
        let res = await conexion.execute(
            'SELECT * FROM productos_proveedores'
        )
        return res[0]
    }

    async buscar(id:any){
        let res = await conexion.execute(
            'SELECT * FROM productos_proveedores WHERE id=?',
            [id]
        )
        return res[0]
    }

    async crear(datos:any){
        let res = await conexion.execute(
            'INSERT INTO productos_proveedores(fecha_compra,precio_total,id_producto,id_proveedor) VALUES (?,?,?,?)',
            [datos.fecha_compra,datos.precio_total,datos.id_producto,datos.id_proveedor]
        )
        return res[0]
    }

    async actualizar(id:any,datos:any){
        let res = await conexion.execute(
            'UPDATE productos_proveedores SET fecha_compra=?,precio_total=?,id_producto=?,id_proveedor=? WHERE id=?',
            [datos.fecha_compra,datos.precio_total,datos.id_producto,datos.id_proveedor,id]
        )
        return res[0]
    }

    async eliminar(id:any){
        let res = await conexion.execute(
            'DELETE FROM productos_proveedores WHERE id=?',
            [id]
        )
        return res[0]
    }

    async totalProveedor(id:any){
    let res = await conexion.execute(
        'SELECT COUNT(*) AS cantidad_productos, COALESCE(SUM(precio_total),0) AS total FROM productos_proveedores WHERE id_proveedor=?',
        [id]
    )
    return res[0]
}
async listarCompras(){
    let res = await conexion.execute(
        `SELECT
            pp.id,
            pp.fecha_compra,
            p.descripcion AS producto,
            pr.nombre AS proveedor,
            pp.precio_total
        FROM productos_proveedores pp
        INNER JOIN productos p ON pp.id_producto = p.id
        INNER JOIN proveedores pr ON pp.id_proveedor = pr.id`
    )
    return res[0]
}

async totalProveedores(){
    let res = await conexion.execute(
        `SELECT
            pr.id,
            pr.nombre,
            COUNT(pp.id) AS cantidad_productos,
            COALESCE(SUM(pp.precio_total),0) AS total
        FROM proveedores pr
        LEFT JOIN productos_proveedores pp
        ON pr.id = pp.id_proveedor
        GROUP BY pr.id, pr.nombre`
    )
    return res[0]
}
}
