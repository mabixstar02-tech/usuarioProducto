import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosModule } from './modules/usuarios/usuarios.module';
import { AccesoModule } from './modules/acceso/acceso.module';
import { ProductosModule } from './modules/productos/productos.module';
import { ProveedoresModule } from './modules/proveedores/proveedores.module';
import { ProductosProveedoresModule } from './modules/productos_proveedores/productos_proveedores.module';

@Module({
    imports: [
        TypeOrmModule.forRoot({
            type: 'mysql',
            host: 'localhost',
            port: 3306,
            username: 'root',
            password: 'Mabel_0238',
            database: 'usuarios_productos',
            autoLoadEntities: true,
            synchronize: false,
            extra: {
                allowPublicKeyRetrieval: true
            }
        }),
        UsuariosModule,
        AccesoModule,
        ProductosModule,
        ProveedoresModule,
        ProductosProveedoresModule
    ]
})
export class AppModule {}