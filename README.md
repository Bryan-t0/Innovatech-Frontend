# Innovatech Solutions - Frontend

Frontend desarrollado con React y Vite para la Evaluacion Parcial 3 de Desarrollo Fullstack III. Consume exclusivamente el API Gateway en `http://localhost:8080/api`.

## Requisitos

- Node.js
- NPM
- Backend activo:
  - `api-gateway` en `8080`
  - `projects-service` en `8081`
  - `resources-service` en `8082`
  - `analytics-service` en `8083`

## Instalacion

```bash
npm install
```

## Ejecucion

```bash
npm run dev
```

Abrir:

```text
http://localhost:5173
```

## Componentes principales

- `DashboardScreen`: panel general con datos integrados desde `/api/dashboard`.
- `ProjectsScreen`: CRUD de proyectos contra `/api/projects`.
- `ResourcesScreen`: CRUD de recursos contra `/api/resources`.
- `AnalyticsScreen`: CRUD de metricas contra `/api/analytics`.
- `api.js`: cliente HTTP centralizado para el API Gateway.

## Integracion

El frontend no llama directamente a los microservicios. Todas las solicitudes pasan por `http://localhost:8080/api`.

## Pruebas y cobertura

```bash
npm test
npm run test:coverage
```

El reporte HTML se genera en `coverage/index.html`. La configuracion exige al menos 60% en lineas, funciones, sentencias y ramas.
