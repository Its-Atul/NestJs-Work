import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

describe('ProductsService', () => {
  let service: ProductsService;
  let repository: Repository<Product>;

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    findAndCount: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: getRepositoryToken(Product),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
    repository = module.get<Repository<Product>>(getRepositoryToken(Product));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should successfully create a product', async () => {
      const createProductDto: CreateProductDto = {
        name: 'Test Product',
        description: 'Test Description',
        price: 99.99,
        stock: 10,
        category: 'Electronics',
        isAvailable: true,
        tags: ['test'],
        imageUrl: 'http://example.com/image.jpg',
      };

      const expectedProduct = {
        id: '1',
        ...createProductDto,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockRepository.create.mockReturnValue(expectedProduct);
      mockRepository.save.mockResolvedValue(expectedProduct);

      const result = await service.create(createProductDto);

      expect(result).toEqual(expectedProduct);
      expect(mockRepository.create).toHaveBeenCalledWith(createProductDto);
      expect(mockRepository.save).toHaveBeenCalledWith(expectedProduct);
    });
  });

  describe('findAll', () => {
    it('should return paginated products', async () => {
      const products: Product[] = [
        {
          id: '1',
          name: 'Product 1',
          description: 'Description 1',
          price: 10,
          stock: 5,
          category: 'Category 1',
          isAvailable: true,
          tags: [],
          imageUrl: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      mockRepository.findAndCount.mockResolvedValue([products, 1]);

      const result = await service.findAll(1, 10);

      expect(result).toEqual({
        data: products,
        total: 1,
        page: 1,
        limit: 10,
      });
      expect(mockRepository.findAndCount).toHaveBeenCalled();
    });

    it('should apply search filter', async () => {
      const products: Product[] = [];
      mockRepository.findAndCount.mockResolvedValue([products, 0]);

      await service.findAll(1, 10, 'test');

      expect(mockRepository.findAndCount).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a product by id', async () => {
      const product: Product = {
        id: '1',
        name: 'Product 1',
        description: 'Description 1',
        price: 10,
        stock: 5,
        category: 'Category 1',
        isAvailable: true,
        tags: [],
        imageUrl: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockRepository.findOne.mockResolvedValue(product);

      const result = await service.findOne('1');

      expect(result).toEqual(product);
      expect(mockRepository.findOne).toHaveBeenCalledWith({ where: { id: '1' } });
    });

    it('should throw NotFoundException when product not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne('999')).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update a product', async () => {
      const updateDto: UpdateProductDto = {
        name: 'Updated Product',
      };

      const existingProduct: Product = {
        id: '1',
        name: 'Product 1',
        description: 'Description 1',
        price: 10,
        stock: 5,
        category: 'Category 1',
        isAvailable: true,
        tags: [],
        imageUrl: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const updatedProduct = { ...existingProduct, ...updateDto };

      mockRepository.findOne.mockResolvedValue(existingProduct);
      mockRepository.save.mockResolvedValue(updatedProduct);

      const result = await service.update('1', updateDto);

      expect(result.name).toBe('Updated Product');
      expect(mockRepository.save).toHaveBeenCalled();
    });
  });

  describe('remove', () => {
    it('should remove a product', async () => {
      const product: Product = {
        id: '1',
        name: 'Product 1',
        description: 'Description 1',
        price: 10,
        stock: 5,
        category: 'Category 1',
        isAvailable: true,
        tags: [],
        imageUrl: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockRepository.findOne.mockResolvedValue(product);
      mockRepository.remove.mockResolvedValue(product);

      await service.remove('1');

      expect(mockRepository.remove).toHaveBeenCalledWith(product);
    });
  });

  describe('updateStock', () => {
    it('should update product stock', async () => {
      const product: Product = {
        id: '1',
        name: 'Product 1',
        description: 'Description 1',
        price: 10,
        stock: 5,
        category: 'Category 1',
        isAvailable: true,
        tags: [],
        imageUrl: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockRepository.findOne.mockResolvedValue(product);
      mockRepository.save.mockResolvedValue({ ...product, stock: 15 });

      const result = await service.updateStock('1', 10);

      expect(result.stock).toBe(15);
    });

    it('should throw error for insufficient stock', async () => {
      const product: Product = {
        id: '1',
        name: 'Product 1',
        description: 'Description 1',
        price: 10,
        stock: 5,
        category: 'Category 1',
        isAvailable: true,
        tags: [],
        imageUrl: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockRepository.findOne.mockResolvedValue(product);

      await expect(service.updateStock('1', -10)).rejects.toThrow();
    });
  });
});
