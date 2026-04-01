# Auth Service - 

## Endpoints
- POST /auth/register
- POST /auth/login
- GET /auth/me
- GET /auth/users
- GET /auth/sellers

## Roles
- CUSTOMER
- SELLER
- ADMIN

## Notas
- /auth/users y /auth/sellers requieren token ADMIN
- /auth/me requiere usuario autenticado
