# Estado actual

## Verificado

- **Fase 1, comunicado por el usuario:** la construcción con Compose terminó correctamente, ambos servicios aparecieron `Up`, el dashboard se visualizó y `/health` y `/api/metrics` respondieron. Esto describe aquella comprobación, no necesariamente el estado actual: [verification.md](../verification.md).
- **Fase 2, comprobado en esta sesión:** `npm test` dentro del contenedor frontend pasó **6 pruebas, todas de [financial-utils.test.ts](../frontend/src/lib/financial-utils.test.ts)**, incluida la de ingresos iguales a gastos. No implica que se hayan ejecutado todas las pruebas del proyecto. La ejecución local falló porque no se encontró Vitest.
- **Estado de Git al preparar la propuesta:** el árbol de trabajo estaba limpio y el último commit era `ebb3f66`. Es una observación de ese momento, no una afirmación permanente.

## Implementado, pero pendiente de verificar

- Las rutas adicionales de métricas y sus casos límite están implementados; no se han verificado individualmente en ejecución durante este trabajo: [routes.py](../backend/app/routes.py).
- Existen pruebas de backend, pero no se han ejecutado durante la inspección documentada. Siguen pendientes el lint y la compilación del frontend: [test_routes.py](../backend/tests/test_routes.py), [verification.md](../verification.md).
- La conexión mediante un origen alternativo `VITE_API_BASE_URL` no se ha comprobado: [App.tsx](../frontend/src/App.tsx#L13).

## Limitaciones observadas

- Los datos son simulados; no se encontró un servicio de base de datos en Compose ni persistencia en las rutas inspeccionadas: [routes.py](../backend/app/routes.py), [docker-compose.yml](../docker-compose.yml).
- El encabezado fija `2024 - Full Year`, aunque las fechas simuladas dependen de la fecha actual: [App.tsx](../frontend/src/App.tsx#L49), [routes.py](../backend/app/routes.py#L65).
- El gráfico de margen muestra «sin datos» si todos los márgenes son cero, incluso si hay puntos en la serie: [profit-percent-chart.tsx](../frontend/src/components/dashboard/profit-percent-chart.tsx#L65).
- La agrupación mensual convierte fechas ISO a `Date` y utiliza getters locales; **riesgo inferido:** una zona horaria negativa podría desplazar fechas de inicio de mes al mes anterior. No se ha comprobado en ejecución: [financial-utils.ts](../frontend/src/lib/financial-utils.ts#L7).

## Trabajo pendiente y prioridades recomendadas

**Recomendaciones, no compromisos ni funcionalidades aprobadas:**

1. Ejecutar las pruebas del backend, el lint y la compilación del frontend.
2. Contrastar los valores y períodos visibles con la respuesta de la API; revisar el encabezado fijo.
3. Probar márgenes cero y fechas de inicio de mes en distintas zonas horarias.
4. Verificar los resultados y límites de las rutas adicionales y el origen alternativo de API.
