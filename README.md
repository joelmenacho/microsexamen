#  Microservices Final

Proyecto MVP de marketplacecon microservicios, frontend cliente y panel admin.

## Estructura
- auth-service
- product-service
- cart-service
- order-service
- gateway
- frontend
- admin
- docker-compose.yml

## Requisitos
- Docker
- Docker Compose

## Puertos
- gateway: 4000
- auth-service: 4001
- product-service: 4002
- cart-service: 4003
- order-service: 4004
- frontend: 5173
- admin: 5174
- mongo: 27017

## Levantar backend
```bash
docker compose up --build
```

## Frontends
Se ejecutan por separado:
```bash
cd frontend && npm install && npm run dev
cd admin && npm install && npm run dev
```

## Flujo demo
1. Registrar usuario CUSTOMER / SELLER / ADMIN en /auth/register
2. Login por /auth/login
3. Seller/Admin crea productos
4. Cliente agrega al carrito
5. Cliente crea orden
6. Admin/Seller revisa órdenes
