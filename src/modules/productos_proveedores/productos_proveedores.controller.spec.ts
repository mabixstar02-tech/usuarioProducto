import { Test, TestingModule } from '@nestjs/testing';
import { ProductosProveedoresController } from './productos_proveedores.controller';

describe('ProductosProveedoresController', () => {
  let controller: ProductosProveedoresController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductosProveedoresController],
    }).compile();

    controller = module.get<ProductosProveedoresController>(ProductosProveedoresController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
