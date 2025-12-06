import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;
  let authToken: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Health Check', () => {
    it('/health (GET)', () => {
      return request(app.getHttpServer())
        .get('/api/v1/health')
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toHaveProperty('status', 'ok');
          expect(res.body.data).toHaveProperty('timestamp');
        });
    });
  });

  describe('Authentication', () => {
    const testUser = {
      email: `test${Date.now()}@example.com`,
      firstName: 'Test',
      lastName: 'User',
      password: 'Password123!',
    };

    it('/auth/register (POST)', () => {
      return request(app.getHttpServer())
        .post('/api/v1/auth/register')
        .send(testUser)
        .expect(201)
        .expect((res) => {
          expect(res.body.data).toHaveProperty('accessToken');
          expect(res.body.data).toHaveProperty('user');
          authToken = res.body.data.accessToken;
        });
    });

    it('/auth/login (POST)', () => {
      return request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({
          email: testUser.email,
          password: testUser.password,
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toHaveProperty('accessToken');
        });
    });

    it('/auth/login (POST) - Invalid credentials', () => {
      return request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({
          email: testUser.email,
          password: 'WrongPassword',
        })
        .expect(401);
    });

    it('/auth/profile (GET) - With token', () => {
      return request(app.getHttpServer())
        .get('/api/v1/auth/profile')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toHaveProperty('email', testUser.email);
        });
    });

    it('/auth/profile (GET) - Without token', () => {
      return request(app.getHttpServer())
        .get('/api/v1/auth/profile')
        .expect(401);
    });
  });

  describe('Products', () => {
    let productId: string;

    it('/products (GET) - Public access', () => {
      return request(app.getHttpServer())
        .get('/api/v1/products')
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toHaveProperty('data');
          expect(Array.isArray(res.body.data.data)).toBe(true);
        });
    });

    it('/products (POST) - Create product with auth', () => {
      return request(app.getHttpServer())
        .post('/api/v1/products')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'Test Product',
          description: 'Test Description',
          price: 99.99,
          stock: 10,
          category: 'Test',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.data).toHaveProperty('id');
          expect(res.body.data.name).toBe('Test Product');
          productId = res.body.data.id;
        });
    });

    it('/products (POST) - Create product without auth', () => {
      return request(app.getHttpServer())
        .post('/api/v1/products')
        .send({
          name: 'Test Product',
          description: 'Test Description',
          price: 99.99,
        })
        .expect(401);
    });

    it('/products (POST) - Validation error', () => {
      return request(app.getHttpServer())
        .post('/api/v1/products')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: '',
          price: -10,
        })
        .expect(400);
    });

    it('/products/:id (GET) - Get product by ID', async () => {
      if (!productId) {
        const createRes = await request(app.getHttpServer())
          .post('/api/v1/products')
          .set('Authorization', `Bearer ${authToken}`)
          .send({
            name: 'Test Product',
            description: 'Test Description',
            price: 99.99,
          });
        productId = createRes.body.data.id;
      }

      return request(app.getHttpServer())
        .get(`/api/v1/products/${productId}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.data.id).toBe(productId);
        });
    });

    it('/products/:id (PATCH) - Update product', () => {
      return request(app.getHttpServer())
        .patch(`/api/v1/products/${productId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'Updated Product',
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.data.name).toBe('Updated Product');
        });
    });

    it('/products/:id (DELETE) - Delete product', () => {
      return request(app.getHttpServer())
        .delete(`/api/v1/products/${productId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(204);
    });

    it('/products/:id (GET) - Get non-existent product', () => {
      return request(app.getHttpServer())
        .get('/api/v1/products/00000000-0000-0000-0000-000000000000')
        .expect(404);
    });
  });

  describe('Products Pagination', () => {
    it('/products?page=1&limit=5 (GET)', () => {
      return request(app.getHttpServer())
        .get('/api/v1/products?page=1&limit=5')
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toHaveProperty('page', 1);
          expect(res.body.data).toHaveProperty('limit', 5);
        });
    });

    it('/products?search=test (GET)', () => {
      return request(app.getHttpServer())
        .get('/api/v1/products?search=test')
        .expect(200);
    });
  });
});
