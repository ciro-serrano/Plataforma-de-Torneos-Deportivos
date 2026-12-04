# Plataforma de Torneos Deportivos

API REST para gestionar torneos deportivos e inscripciones. Pre-entrega 1 de Backend II (CoderHouse).

## Temática

Torneos deportivos: los organizadores publican eventos con fecha, precio y cupos.

## Tecnologías

- Node.js (módulos ESM)
- Express
- MongoDB y Mongoose
- dotenv

## Instalación

```bash
git clone https://github.com/ciro-serrano/Plataforma-de-Torneos-Deportivos
cd Plataforma-de-Torneos-Deportivos
npm install
```

## Variables de entorno

Copiar `.env.example` como `.env` y completar:

| Variable   | Descripción                            |
| ---------- | -------------------------------------- |
| PORT       | Puerto del servidor (por defecto 3000) |
| NODE_ENV   | Entorno de ejecución                   |
| MONGO_URL  | Cadena de conexión a MongoDB           |
| JWT_SECRET | Clave para JWT (próximas entregas)     |

## Ejecución

```bash
npm start
```

## Estructura de carpetas

```
src/
├── app.js
├── server.js
├── config/
├── routes/
├── controllers/
├── services/
├── repositories/
├── dao/
├── models/
├── middlewares/
└── utils/
```

## Rutas disponibles

| Método | Ruta          | Descripción                        |
| ------ | ------------- | ---------------------------------- |
| GET    | /api/health   | Estado del servidor                |
| GET    | /api/events   | Lista de eventos (vacía por ahora) |
| GET    | /api/sessions | Estructura base de sesiones        |
