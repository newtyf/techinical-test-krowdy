# Sistema de Configuración de Presupuestos - Krowdy

Este proyecto es un sistema completo de configuración de presupuestos para la prueba tecnica de krowdy
 que incluye un backend con GraphQL y Prisma, y un frontend desarrollado con React, TypeScript y Material-UI.

## 🏗️ Arquitectura del Proyecto

El proyecto está estructurado como un monorepo con las siguientes aplicaciones:

- **Backend**: API GraphQL con Express, Prisma ORM y PostgreSQL
- **Frontend**: Aplicación React con TypeScript, Material-UI y Apollo Client

## 📋 Prerrequisitos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión 18 o superior)
- [pnpm](https://pnpm.io/) (gestor de paquetes)
- [PostgreSQL](https://www.postgresql.org/) (base de datos)
- [Git](https://git-scm.com/)

## 🚀 Configuración Inicial

### 1. Clonar el Repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd budget_configuration_krowdy
```

### 2. Instalar Dependencias

```bash
# Instalar dependencias del workspace
pnpm install

# O instalar por separado en cada aplicación
cd apps/backend && pnpm install
cd ../frontend && pnpm install
```

### 3. Configurar Variables de Entorno

Crea un archivo `.env` en el directorio `apps/backend/`:

```bash
cd apps/backend
cp .env.example .env  # Si existe un archivo de ejemplo
```

Configura las siguientes variables en el archivo `.env`:

```env
# Base de datos
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/nombre_base_datos"

# Configuración del servidor
PORT=4000
NODE_ENV=development

# Logging
LOG_LEVEL=info
```

### 4. Configurar Base de Datos

#### Opción A: Usando Docker (Recomendado)

```bash
# Crear y ejecutar contenedor PostgreSQL
docker run --name postgres-krowdy \
  -e POSTGRES_PASSWORD=tu_contraseña \
  -e POSTGRES_USER=tu_usuario \
  -e POSTGRES_DB=budget_config \
  -p 5432:5432 \
  -d postgres:15
```

#### Opción B: Instalación Local

1. Instala PostgreSQL en tu sistema
2. Crea una base de datos llamada `budget_config`
3. Asegúrate de que el usuario tenga permisos de acceso

### 5. Ejecutar Migraciones de Base de Datos

```bash
cd apps/backend

# Generar el cliente de Prisma
pnpm prisma generate

# Ejecutar migraciones
pnpm prisma migrate dev

# (Opcional) Poblar la base de datos con datos de ejemplo
pnpm run seed
```

### 6. Verificar la Base de Datos

```bash
# Abrir Prisma Studio para visualizar los datos
pnpm prisma studio
```

## 🏃‍♂️ Ejecutar el Proyecto

### Desarrollo

#### Backend

```bash
cd apps/backend

# Modo desarrollo con recarga automática
pnpm run dev

# Modo desarrollo completo (incluye build del frontend)
pnpm run dev:full
```

#### Frontend

```bash
cd apps/frontend

# Servidor de desarrollo
pnpm run dev
```

### Producción

```bash
# Construir ambas aplicaciones
pnpm run build

# Ejecutar el backend en producción
cd apps/backend
pnpm start
```

## 📱 Acceso a la Aplicación

- **Frontend**: http://localhost:5173
- **Backend GraphQL**: http://localhost:4000/graphql
- **Prisma Studio**: http://localhost:5555

## 🛠️ Scripts Disponibles

### Workspace (Raíz)

```bash
pnpm install          # Instalar todas las dependencias
```

### Backend

```bash
pnpm run dev          # Desarrollo con recarga automática
pnpm run dev:full     # Desarrollo completo
pnpm run build        # Construir para producción
pnpm start            # Ejecutar en producción
pnpm run seed         # Poblar base de datos
```

### Frontend

```bash
pnpm run dev          # Servidor de desarrollo
pnpm run build        # Construir para producción
pnpm run preview      # Vista previa de la build
pnpm run lint         # Ejecutar linter
```

## 🗄️ Estructura de la Base de Datos

El sistema incluye las siguientes entidades principales:

- **Plant**: Plantas de producción
- **Operation**: Operaciones disponibles
- **VolumeRange**: Rangos de volumen (300kg, 500kg, 1T, 3T, etc.)
- **IndirectCost**: Costos indirectos por operación y rango de volumen

## 🔧 Tecnologías Utilizadas

### Backend
- **Node.js** con **TypeScript**
- **Express.js** como framework web
- **Apollo Server** para GraphQL
- **Prisma** como ORM
- **PostgreSQL** como base de datos
- **Pino** para logging

### Frontend
- **React 19** con **TypeScript**
- **Material-UI (MUI)** para componentes
- **Apollo Client** para GraphQL
- **React Router** para navegación
- **Zustand** para manejo de estado
- **Vite** como bundler

## 📁 Estructura del Proyecto

```
budget_configuration_krowdy/
├── apps/
│   ├── backend/           # API GraphQL
│   │   ├── src/
│   │   │   ├── graphql/   # Schema y resolvers GraphQL
│   │   │   ├── config/    # Configuraciones
│   │   │   └── generated/ # Cliente Prisma generado
│   │   └── prisma/        # Schema y migraciones de BD
│   └── frontend/          # Aplicación React
│       ├── src/
│       │   ├── auth/      # Autenticación
│       │   ├── quotation/ # Sistema de cotizaciones
│       │   ├── components/# Componentes reutilizables
│       │   └── services/  # Servicios API
├── package.json
└── pnpm-workspace.yaml
```

## 🐛 Solución de Problemas

### Error de Conexión a Base de Datos

1. Verifica que PostgreSQL esté ejecutándose
2. Confirma las credenciales en el archivo `.env`
3. Asegúrate de que la base de datos exista

### Error de Dependencias

```bash
# Limpiar cache de pnpm
pnpm store prune

# Reinstalar dependencias
rm -rf node_modules
pnpm install
```

### Error de Prisma

```bash
cd apps/backend

# Regenerar cliente Prisma
pnpm prisma generate

# Resetear base de datos (¡CUIDADO! Esto elimina todos los datos)
pnpm prisma migrate reset
```
