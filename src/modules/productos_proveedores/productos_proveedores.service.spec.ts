import { Test, TestingModule } from '@nestjs/testing';
import { ProductosProveedoresService } from './productos_proveedores.service';

describe('ProductosProveedoresService', () => {
  let service: ProductosProveedoresService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductosProveedoresService],
    }).compile();

    service = module.get<ProductosProveedoresService>(ProductosProveedoresService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
