# Reglas de frontend

## 1. Separación de datos y presentación

Mantén la obtención y transformación de datos del dashboard fuera de los componentes de presentación. Pasa a estos componentes los resultados y estados necesarios mediante props tipadas.

- **Ámbito:** [`App.tsx`](../../frontend/src/App.tsx), los componentes de [`dashboard/`](../../frontend/src/components/dashboard/) y las utilidades financieras.
- **Referencias:** [`App.tsx`](../../frontend/src/App.tsx#L29) obtiene y transforma movimientos; [`kpi-row.tsx`](../../frontend/src/components/dashboard/kpi-row.tsx#L6) recibe métricas y estado mediante props.

## 2. Utilidades financieras y pruebas

Reutiliza las utilidades financieras existentes para cálculos y formatos compartidos. Cuando cambies su comportamiento, actualiza sus consumidores y añade o ajusta pruebas para los resultados y casos límite afectados.

- **Ámbito:** [`financial-utils.ts`](../../frontend/src/lib/financial-utils.ts), sus consumidores y [`financial-utils.test.ts`](../../frontend/src/lib/financial-utils.test.ts).
- **Referencias:** [`financial-utils.ts`](../../frontend/src/lib/financial-utils.ts#L21) calcula KPIs; [`financial-utils.test.ts`](../../frontend/src/lib/financial-utils.test.ts#L35) comprueba cálculos y el caso sin ingresos.

## 8. Sin fallback silencioso de datos simulados

No sustituyas silenciosamente una respuesta fallida de la API por datos simulados. Si se introduce un modo de demostración, debe ser explícito y distinguirse visualmente del estado de error y de los datos recibidos de la API.

- **Ámbito:** carga y presentación de datos en [`frontend/src/`](../../frontend/src/).
- **Referencias:** [`App.tsx`](../../frontend/src/App.tsx#L15) detecta respuestas HTTP fallidas y muestra un error; [`mock-data.ts`](../../frontend/src/lib/mock-data.ts#L3) contiene datos simulados.
