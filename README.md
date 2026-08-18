# TechNova 🛒

Tienda online de tecnología construida con **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS** y **Prisma**. Incluye catálogo con búsqueda y filtros, carrito de compras, autenticación, pagos con **Stripe** y un panel de administración.

Proyecto full-stack pensado como portafolio: cubre las habilidades que más buscan los reclutadores (Server Components, Server Actions, base de datos, auth, pagos y roles).

## ✨ Características

- **Catálogo** con búsqueda, filtros por categoría y ordenamiento
- **Detalle de producto** con productos relacionados
- **Carrito de compras** persistente (Zustand + localStorage)
- **Autenticación** (JWT + bcrypt) con login/registro y roles (`USER` / `ADMIN`)
- **Pagos con Stripe Checkout** (modo test) + webhooks que actualizan el stock
- **Panel de administración**: dashboard con métricas, CRUD de productos, gestión de pedidos
- **Historial de pedidos** por usuario
- **Responsive**, SEO (metadata) e imágenes optimizadas con `next/image`

## 🧰 Stack tecnológico

| Capa | Tecnología |
|------|-----------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Lenguaje | TypeScript |
| UI | Tailwind CSS v4 + shadcn/ui (Base UI) |
| Base de datos | SQLite (Prisma ORM) — migrable a PostgreSQL |
| Auth | JWT (`jose`) + `bcryptjs`, cookies httpOnly |
| Pagos | Stripe (Checkout + Webhooks) |
| Estado cliente | Zustand |
| Validación | Zod |

## 🚀 Cómo ejecutar el proyecto

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env
# Genera un secreto para AUTH_SECRET:
#   openssl rand -base64 32

# 3. Crear la base de datos y los datos de ejemplo
npm run db:push
npm run db:seed

# 4. Levantar el servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### Usuarios de prueba

| Rol | Correo | Contraseña |
|-----|--------|-----------|
| Admin | `admin@technova.dev` | `admin1234` |
| Cliente | `cliente@technova.dev` | `usuario1234` |

## 💳 Configurar pagos con Stripe (opcional)

El checkout funciona sin Stripe (muestra un aviso). Para habilitar pagos reales en modo test:

1. Crea una cuenta en [Stripe](https://stripe.com) y obtén tus claves de prueba (`sk_test_...` y `pk_test_...`).
2. Agrégalas a `.env`:
   ```env
   STRIPE_SECRET_KEY="sk_test_..."
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
   ```
3. Para recibir webhooks localmente:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```
   Copia el `whsec_...` que imprime y agrégalo a `STRIPE_WEBHOOK_SECRET`.
4. Usa una tarjeta de prueba como `4242 4242 4242 4242`.

## 📁 Estructura del proyecto

```
src/
  app/                  # Rutas (App Router)
    (auth)/login        # Login y registro
    products/           # Catálogo y detalle de producto
    cart | checkout     # Carrito y pago
    account/orders      # Historial de pedidos (protegido)
    admin/              # Panel de administración (rol ADMIN)
    api/webhooks/stripe # Webhook de Stripe
  components/           # Componentes reutilizables
  lib/                  # Lógica: prisma, auth, sesión, stripe, validaciones
  proxy.ts              # Protección de rutas (equivalente a middleware)
prisma/
  schema.prisma         # Modelo de datos
  seed.ts               # Datos de ejemplo
```

## 🗄️ Migrar a PostgreSQL (producción)

Prisma permite cambiar de base de datos con un solo cambio en `.env`:

```env
DATABASE_URL="postgresql://user:pass@host:5432/technova?sslmode=require"
```

Luego ejecuta `npx prisma db push` (o una migración con `npx prisma migrate dev`).

## 📦 Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Servir el build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Verificación de tipos |
| `npm run db:push` | Sincronizar esquema |
| `npm run db:seed` | Sembrar datos de ejemplo |
| `npm run db:studio` | Explorar la DB con Prisma Studio |

## 📄 Licencia

MIT
