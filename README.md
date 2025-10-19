# 💰 Nómina Microservice

Microservicio de gestión de nóminas y pagos para el proyecto Brigida.

## 📋 Descripción

Este microservicio maneja:
- ✅ Nóminas mensuales de trabajadores
- ✅ Registro de pagos
- ✅ Cuotas de residentes
- ✅ Reportes y resúmenes

## 🏗️ Arquitectura

- **Framework**: NestJS
- **Base de datos**: PostgreSQL + Prisma ORM
- **Comunicación**: TCP (puerto 4002)
- **Autenticación**: JWT vía Gateway

## 🚀 Inicio Rápido

### Opción 1: Script Automático (Recomendado)

```bash
# Ejecutar script de instalación
./install.sh
```

El script automáticamente:
- ✅ Instala dependencias
- ✅ Crea archivo .env desde .env.example
- ✅ Genera Prisma Client
- ✅ Ejecuta migraciones (opcional)
- ✅ Compila el proyecto

### Opción 2: Instalación Manual

#### 1. Instalar dependencias

```bash
pnpm install
```

#### 2. Configurar variables de entorno

Crea un archivo `.env`:

```env
PORT=4002
DATABASE_URL="postgresql://user:password@localhost:5432/nomina_db?schema=public"
NATS_SERVERS=nats://localhost:4222
```

#### 3. Ejecutar migraciones

```bash
pnpm prisma generate
pnpm prisma migrate dev --name init
```

#### 4. Iniciar el microservicio

```bash
# Desarrollo
pnpm start:dev

# Producción
pnpm build
pnpm start:prod
```

## 📚 Documentación

Ver documentación completa en: [`docs/NOMINA-MICROSERVICE.md`](../docs/NOMINA-MICROSERVICE.md)

## 🔌 Endpoints (vía Gateway)

### Nóminas

- `POST /nomina` - Crear nómina
- `GET /nomina` - Listar nóminas
- `GET /nomina/:id` - Obtener nómina
- `PATCH /nomina/:id` - Actualizar nómina
- `DELETE /nomina/:id` - Eliminar nómina
- `GET /nomina/resumen` - Resumen general
- `GET /nomina/periodo/:anio/:mes` - Nóminas por período
- `GET /nomina/user/:userId` - Nóminas por trabajador

### Pagos

- `POST /nomina/pago` - Registrar pago
- `GET /nomina/pago/all` - Listar pagos
- `GET /nomina/pago/:id` - Obtener pago
- `PATCH /nomina/pago/:id` - Actualizar pago
- `DELETE /nomina/pago/:id` - Eliminar pago
- `GET /nomina/pago/resumen` - Resumen de pagos
- `GET /nomina/pago/nomina/:nominaId` - Pagos de una nómina

## 🔐 Roles y Permisos

| Rol | Permisos |
|-----|----------|
| `admin` | CRUD completo |
| `trabajador` | Ver solo sus datos |

## 🗂️ Estructura del Proyecto

```
nomina-ms/
├── prisma/
│   └── schema.prisma          # Esquema de base de datos
├── src/
│   ├── config/
│   │   └── envs.ts           # Configuración
│   ├── prisma/
│   │   ├── prisma.module.ts
│   │   └── prisma.service.ts
│   ├── nomina/
│   │   ├── dto/
│   │   ├── nomina.controller.ts
│   │   ├── nomina.service.ts
│   │   └── nomina.module.ts
│   ├── pago/
│   │   ├── dto/
│   │   ├── pago.controller.ts
│   │   ├── pago.service.ts
│   │   └── pago.module.ts
│   ├── app.module.ts
│   └── main.ts
└── README.md
```

## 🧪 Testing

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e

# Test coverage
pnpm test:cov
```

## 🛠️ Comandos Útiles

```bash
# Ver estado de migraciones
pnpm prisma migrate status

# Crear nueva migración
pnpm prisma migrate dev --name nombre_migracion

# Resetear base de datos
pnpm prisma migrate reset

# Abrir Prisma Studio
pnpm prisma studio
```

## 📊 Modelo de Datos

### Nomina
```typescript
{
  id: string        // UUID
  userId: string    // Ref a User (rol trabajador)
  cantidad: number  // Sueldo base
  extra: number     // Bonos/extras
  periodo: string   // "2025-01"
  anio: number      // 2025
  mes: number       // 1-12
  isUser: string    // Admin que creó
  pagos: Pago[]     // Pagos asociados
}
```

### Pago
```typescript
{
  id: string
  nominaId: string
  monto: number
  metodoPago: 'TRANSFERENCIA' | 'EFECTIVO' | 'CHEQUE'
  estado: 'PENDIENTE' | 'COMPLETADO' | 'FALLIDO'
  referencia?: string
  comprobante?: string
  fechaPago?: Date
}
```

## 🔄 Integración con Otros Servicios

- **users-ms**: Obtiene información de usuarios/trabajadores
- **client-gateway**: Expone endpoints REST
- **auth-ms**: Valida JWT y permisos

## 📝 Notas Importantes

- Los trabajadores son usuarios con rol `"trabajador"` en `users-ms`
- Solo puede haber **una nómina por trabajador por mes**
- Los pagos están vinculados a nóminas específicas
- No se pueden eliminar nóminas con pagos asociados

## 🐛 Troubleshooting

### Error: Cannot find module '@prisma/client'
```bash
pnpm prisma generate
```

### Error: Database connection failed
Verifica que PostgreSQL esté corriendo y que `DATABASE_URL` sea correcto.

### Puerto 4002 en uso
Cambia el `PORT` en `.env` o libera el puerto:
```bash
lsof -ti:4002 | xargs kill -9
```

## 📞 Soporte

Para más información, consulta la documentación completa en `docs/NOMINA-MICROSERVICE.md`

---

**Proyecto Brigida** - Sistema de Gestión de Condominios
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ pnpm install
```

## Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

## Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ pnpm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
