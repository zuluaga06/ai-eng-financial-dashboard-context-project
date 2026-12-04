# Producto y propósito

## Producto y propósito

**Observado en el código:** es un dashboard de métricas financieras que reúne ingresos, gastos, beneficio y margen en una vista con gráficos mensuales. Su función observable es facilitar la consulta de esas métricas; no se ha identificado un objetivo de negocio más específico. Fuentes: [README.md](../README.md), [App.tsx](../frontend/src/App.tsx).

## Funcionalidades actuales del frontend

- Tarjetas de ingresos, gastos, beneficio y margen.
- Gráficos mensuales de ingresos frente a gastos y de margen.
- Estados de carga y mensaje visible si falla la API.

Fuentes: [kpi-row.tsx](../frontend/src/components/dashboard/kpi-row.tsx), [income-outcome-chart.tsx](../frontend/src/components/dashboard/income-outcome-chart.tsx), [profit-percent-chart.tsx](../frontend/src/components/dashboard/profit-percent-chart.tsx), [App.tsx](../frontend/src/App.tsx).

## Datos y procedencia

**Observado:** el frontend obtiene movimientos de `GET /api/metrics` y calcula localmente los indicadores y las series mensuales. El backend genera **360 movimientos simulados**, con semilla fija y fechas dependientes de la fecha actual. No son datos financieros reales. Fuentes: [App.tsx](../frontend/src/App.tsx#L15), [financial-utils.ts](../frontend/src/lib/financial-utils.ts), [routes.py](../backend/app/routes.py#L94).

Existe también un conjunto simulado en el frontend, pero no se ha encontrado que la pantalla lo importe o use como fallback: [mock-data.ts](../frontend/src/lib/mock-data.ts).

## Backend frente a frontend

**Observado:** además de `GET /api/metrics`, el backend implementa:

- `GET /api/metrics/facets`: opciones de filtro y rango de fechas.
- `GET /api/metrics/summary`: resumen por día, semana o mes.
- `GET /api/metrics/categories/top`: categorías principales.
- `GET /api/metrics/comparison`: comparación entre períodos.
- `GET /api/metrics/alerts`: alertas de incremento de gastos.
- `GET /api/metrics/b2b` y `/api/metrics/b2c`: movimientos por tipo de negocio.
- `GET /health`: comprobación básica del servicio.

Estas rutas están en [routes.py](../backend/app/routes.py#L243). **La pantalla actual solo solicita `/api/metrics`**; no se observan controles que consuman las demás: [App.tsx](../frontend/src/App.tsx#L15).
