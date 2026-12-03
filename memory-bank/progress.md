# Progreso

Registro de la sesión del 2 y 3 de diciembre de 2026. Las observaciones de Git y los resultados de ejecución corresponden a ese momento.

## Skills

- Se instalaron y revisaron las skills comunitarias [accessibility](../.agents/skills/accessibility/SKILL.md), [vercel-react-best-practices](../.agents/skills/vercel-react-best-practices/SKILL.md) y [performance](../.agents/skills/performance/SKILL.md). Los archivos de estas skills y `skills-lock.json` estaban sin seguimiento al redactar este registro.
- Se creó [financial-metrics-validation](../.skills/financial-metrics-validation/SKILL.md) y se aplicó su procedimiento a los KPI y las series mensuales. El archivo estaba sin seguimiento y el cargador de skills no lo reconoció; la guía se leyó y aplicó directamente.

## Mejoras aplicadas y verificadas

- **`50c657d` — `fix: improve dashboard accessibility`:** título descriptivo de página y mensaje de error con `role="alert"` y `lang="es"`: [index.html](../frontend/index.html), [App.tsx](../frontend/src/App.tsx).
- **`ba29406` — `perf: reuse currency formatter`:** reutilización de `Intl.NumberFormat` con las opciones originales y cinco casos adicionales para cero, negativos, agrupación y redondeo: [financial-utils.ts](../frontend/src/lib/financial-utils.ts), [financial-utils.test.ts](../frontend/src/lib/financial-utils.test.ts).
- Ambos commits se publicaron en `origin/feature/agent-skills`. El frontend pasó **11 pruebas** y el backend **15 pruebas** en las imágenes Docker existentes; el backend emitió un aviso de deprecación de TestClient. El build del frontend también pasó, con un aviso de Vite por un chunk superior a 500 kB.

## Validación financiera

- Se contrastaron los 360 movimientos simulados de `GET /api/metrics` con un cálculo independiente. Para los datos generados en esa ejecución, del 2 de diciembre de 2025 al 27 de noviembre de 2026, coincidieron ingresos **1.258.146,87 USD**, gastos **762.132,26 USD**, beneficio **496.014,61 USD** y margen **39,4242 %**, salvo precisión normal de coma flotante. Se comprobaron los cálculos y formateadores, no la pantalla en un navegador.
- En UTC, los 12 puntos mensuales del frontend coincidieron con el resumen mensual del backend. Con `America/New_York`, 11 meses presentaron diferencias; un movimiento del 1 de febrero de 2024 se agrupó en enero.
- Se comprobaron también los KPI con datos vacíos y sin ingresos. Las pruebas existentes incluyen igualdad de ingresos y gastos y límites de fecha inclusivos: [financial-utils.test.ts](../frontend/src/lib/financial-utils.test.ts), [test_routes.py](../backend/tests/test_routes.py).

## Auditorías y pendientes

- **Accesibilidad:** los tres problemas confirmados se corrigieron en `50c657d`. Quedaron pendientes de prueba manual la alternativa textual y distinción de series de los gráficos, la semántica de sus títulos y las condiciones de la animación de carga.
- **Performance:** el build medido generó un único JS de **584,29 kB minificados / 175,20 kB gzip**. Se identificaron como hipótesis la carga inicial de Recharts, el inicio de la petición tras montar React y posibles desplazamientos al sustituir esqueletos. No se realizó una traza de navegador ni se obtuvieron Core Web Vitals de campo; no se implementó `React.lazy`. Queda pendiente medir antes de decidir cambios.
- **Período visible:** el encabezado fija `2024 - Full Year`, aunque los datos simulados comprobados corresponden a otro período: [App.tsx](../frontend/src/App.tsx), [routes.py](../backend/app/routes.py).
- **Fechas mensuales:** corregir y probar el desplazamiento de fechas en zonas horarias negativas: [financial-utils.ts](../frontend/src/lib/financial-utils.ts).
- **Margen cero:** el gráfico indica que no hay datos si todos los márgenes son cero, aunque existan puntos: [profit-percent-chart.tsx](../frontend/src/components/dashboard/profit-percent-chart.tsx).
