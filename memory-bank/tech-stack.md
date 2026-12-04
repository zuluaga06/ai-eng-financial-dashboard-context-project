# Stack tecnológico

## Frontend

**Observado:** React y TypeScript, Vite, Tailwind CSS y Recharts. Los scripts de desarrollo, compilación, lint y pruebas usan Vite, TypeScript, ESLint y Vitest: [package.json](../frontend/package.json), [vite.config.ts](../frontend/vite.config.ts).

Entrada: [index.html](../frontend/index.html) → [main.tsx](../frontend/src/main.tsx) → [App.tsx](../frontend/src/App.tsx).

## Backend

**Observado:** Python, FastAPI y modelos Pydantic; Uvicorn sirve la aplicación y debugpy está configurado para depuración. Las pruebas utilizan pytest y `TestClient`: [main.py](../backend/app/main.py), [routes.py](../backend/app/routes.py), [requirements.txt](../backend/requirements.txt), [test_routes.py](../backend/tests/test_routes.py).

La entrada es `app.main:app`; la aplicación registra el router de métricas: [backend/Dockerfile](../backend/Dockerfile), [main.py](../backend/app/main.py).

## Arquitectura y comunicación

**Observado:** Docker Compose levanta dos servicios, frontend y backend. En el entorno de desarrollo, el frontend solicita `/api/metrics` y el proxy de Vite envía `/api` a `http://backend:8000`; esta configuración no describe una arquitectura de producción. `VITE_API_BASE_URL` permite anteponer otro origen. El backend configura CORS: [docker-compose.yml](../docker-compose.yml), [vite.config.ts](../frontend/vite.config.ts), [App.tsx](../frontend/src/App.tsx), [main.py](../backend/app/main.py).

Puertos publicados: `5173` frontend, `8000` backend y `5678` depuración.

## Ejecución y pruebas

El arranque documentado desde la raíz es:

```bash
docker compose up --build
```

El frontend define `npm test`, `npm run lint` y `npm run build`. El backend dispone de pruebas pytest. Fuentes: [README.md](../README.md), [package.json](../frontend/package.json), [test_routes.py](../backend/tests/test_routes.py).

## Estructura principal

- [frontend/src/components/](../frontend/src/components/): componentes de presentación.
- [frontend/src/lib/](../frontend/src/lib/): tipos, utilidades y pruebas financieras.
- [backend/app/](../backend/app/): aplicación, modelos y rutas.
- [backend/tests/](../backend/tests/): pruebas del backend.
- [.agents/rules/](../.agents/rules/): reglas aprobadas para agentes.
- [verification.md](../verification.md): verificaciones de la Fase 1.
