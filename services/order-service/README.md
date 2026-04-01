# Order Service

Microservicio de órdenes

## Endpoints
- POST /orders
- GET /orders/my
- GET /orders/seller
- GET /orders/admin
- PATCH /orders/:id/status

Roles:
- CUSTOMER: crea y ve sus órdenes
- SELLER: ve órdenes que contienen sus productos
- ADMIN: ve todas las órdenes y puede actualizar estado
