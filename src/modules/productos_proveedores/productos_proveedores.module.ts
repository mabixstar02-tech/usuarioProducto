import { Module } from '@nestjs/common';
import { ProductosProveedoresController } from './productos_proveedores.controller';
import { ProductosProveedoresService } from './productos_proveedores.service';

@Module({
    controllers: [ProductosProveedoresController],
    providers: [ProductosProveedoresService]
})
export class ProductosProveedoresModule {}