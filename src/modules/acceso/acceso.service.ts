import { Injectable, UnauthorizedException } from '@nestjs/common';
import { conexion } from '../../db/db';
import bcrypt from 'bcrypt';

@Injectable()
export class AccesoService {

    // INICIAR SESIÓN
    async logearse(datos: any) {

        let correo = datos.correo || datos.email;
        let password = datos.password;

        // Verificar que lleguen los datos
        if (!correo || !password) {
            throw new UnauthorizedException('Inicio de sesión incorrecto');
        }

        // Buscar usuario por correo
        let [respuesta]: any = await conexion.execute(
            'SELECT correo, password FROM usuarios WHERE correo = ?',
            [correo]
        );

        // Verificar si el correo existe
        if (respuesta.length === 0) {
            throw new UnauthorizedException('Inicio de sesión incorrecto');
        }

        // Comparar contraseña
        let resEncript = await bcrypt.compare(
            password,
            respuesta[0].password
        );

        // Verificar contraseña
        if (!resEncript) {
            throw new UnauthorizedException('Inicio de sesión incorrecto');
        }

        // Inicio de sesión correcto
        return {
            mensaje: 'Inicio de sesión exitoso',
            respuesta: respuesta[0].correo,
            encript: true
        };
    }


    // REGISTRAR USUARIO
    async registro(datos: any) {

        let nombre = datos.nombre;
        let apellido = datos.apellido;
        let correo = datos.correo || datos.email;
        let password = datos.password;
        let id_rol = datos.id_rol || 1;

        // Verificar datos obligatorios
        if (!nombre || !apellido || !correo || !password) {
            return {
                mensaje: 'Todos los campos son obligatorios'
            };
        }

        // Verificar si el correo ya existe
        let [buscado]: any = await conexion.execute(
            'SELECT correo FROM usuarios WHERE correo = ?',
            [correo]
        );

        if (buscado.length > 0) {
            return {
                mensaje: 'El correo ya está registrado'
            };
        }

        // Encriptar contraseña
        let passwordEncriptado = await bcrypt.hash(password, 10);

        // Insertar usuario
        let [respuesta]: any = await conexion.execute(
            'INSERT INTO usuarios (nombre, apellido, correo, password, id_rol) VALUES (?, ?, ?, ?, ?)',
            [nombre, apellido, correo, passwordEncriptado, id_rol]
        );

        return {
            mensaje: 'Usuario registrado correctamente',
            usuario: {
                id: respuesta.insertId,
                nombre: nombre,
                apellido: apellido,
                correo: correo,
                id_rol: id_rol
            }
        };
    }
}