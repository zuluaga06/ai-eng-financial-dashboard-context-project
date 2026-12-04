# Verificación de la Fase 1

Este documento distingue las comprobaciones manuales comunicadas por el usuario
de los hechos observados mediante inspección del repositorio. Los resultados
manuales describen esa comprobación, no necesariamente el estado actual.

## 1. Estructura y propósito

### Observado en el código

El proyecto es un dashboard de métricas financieras con un frontend React y
TypeScript en [`frontend/`](./frontend/) y una API FastAPI en
[`backend/`](./backend/). La configuración de los servicios está en
[`docker-compose.yml`](./docker-compose.yml).

La pantalla muestra indicadores de ingresos, gastos, beneficio y margen, y
gráficos mensuales de ingresos frente a gastos y de margen. El frontend calcula
estos valores a partir de los movimientos recibidos de la API:
[`App.tsx`](./frontend/src/App.tsx) y
[`financial-utils.ts`](./frontend/src/lib/financial-utils.ts).

El backend genera 360 movimientos simulados con semilla fija y fechas
dependientes de la fecha actual; no son datos financieros reales. La etiqueta
del período en la interfaz está fijada a `2024 - Full Year`, por lo que no
necesariamente corresponde a las fechas generadas:
[`routes.py`](./backend/app/routes.py) y [`App.tsx`](./frontend/src/App.tsx).

## 2. Cómo ejecutar el proyecto

### Observado en la configuración

Desde la raíz, el comando documentado para construir e iniciar los servicios es:

```bash
docker compose up --build
```

El frontend estará disponible en `http://localhost:5173`, el backend en
`http://localhost:8000` y la documentación de la API en
`http://localhost:8000/docs`. Véase [`README.md`](./README.md).

## 3. Servicios, puertos y puntos de entrada

### Observado en el código y la configuración

| Servicio | Ejecución configurada | Puerto publicado | Entrada principal |
| --- | --- | --- | --- |
| Frontend | Servidor de desarrollo Vite | `5173` | [`index.html`](./frontend/index.html) → [`main.tsx`](./frontend/src/main.tsx) → [`App.tsx`](./frontend/src/App.tsx) |
| Backend | Uvicorn con recarga, iniciado mediante debugpy | `8000`; depuración `5678` | [`app.main:app`](./backend/app/main.py), que registra [`routes.py`](./backend/app/routes.py) |

Las imágenes y comandos de arranque se definen en
[`frontend/Dockerfile`](./frontend/Dockerfile) y
[`backend/Dockerfile`](./backend/Dockerfile). Compose monta los directorios de
código y declara la dependencia del frontend respecto del backend; esto no
garantiza por sí solo que la API esté lista para responder.

El frontend solicita `GET /api/metrics`. Por defecto utiliza una ruta relativa
y el proxy de desarrollo de Vite redirige `/api` a `http://backend:8000`.
`VITE_API_BASE_URL` permite anteponer otro origen:
[`App.tsx`](./frontend/src/App.tsx) y
[`vite.config.ts`](./frontend/vite.config.ts).

La API implementa, además de `/health` y `/api/metrics`, rutas para opciones de
filtros, resúmenes, categorías principales, comparaciones, alertas y movimientos
B2B/B2C. Esas rutas adicionales no son consumidas por la pantalla actual:
[`routes.py`](./backend/app/routes.py).

## 4. Comprobaciones realizadas y resultados

### Verificado manualmente por el usuario

| Comprobación | Resultado comunicado |
| --- | --- |
| `docker compose up --build` | Finalizó correctamente y construyó las imágenes. |
| Navegador | El frontend se visualizó correctamente con las tarjetas KPI y los gráficos financieros. |
| `GET /health` | Respondió `{"status":"ok"}`. |
| `GET /api/metrics` | Devolvió información en formato JSON. |
| `docker compose ps` | Confirmó los servicios frontend y backend en estado `Up`. |
| Puertos publicados | `5173` para frontend, `8000` para backend y `5678` para depuración. |

### Observado durante la inspección anterior

Se localizaron pruebas del backend en
[`test_routes.py`](./backend/tests/test_routes.py) y pruebas de utilidades del
frontend en
[`financial-utils.test.ts`](./frontend/src/lib/financial-utils.test.ts). No se
ejecutaron durante esa inspección.

## 5. Limitaciones y aspectos pendientes

### Pendiente de verificar

- Ejecutar las pruebas automatizadas y comprobar sus resultados; también quedan
  pendientes el lint y la compilación del frontend.
- Verificar individualmente los filtros y las rutas adicionales de la API, así
  como sus resultados y casos límite.
- Contrastar los valores y períodos mostrados en la interfaz con los datos
  devueltos por la API; la visualización correcta comunicada no confirma por sí
  sola la exactitud de los cálculos.
- Comprobar la conexión con un origen alternativo mediante `VITE_API_BASE_URL`.

### No encontrado o con acceso restringido

- No se encontró un servicio de base de datos en Compose ni persistencia en las
  rutas del backend inspeccionadas.
- La política de contenido de la organización impidió inspeccionar
  [`frontend/.env.example`](./frontend/.env.example); por tanto, su contenido
  no se ha verificado.
