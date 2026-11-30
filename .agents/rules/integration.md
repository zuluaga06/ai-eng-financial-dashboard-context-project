# Reglas de integración

## 3. Contrato de movimientos compartido

Cuando cambies campos, tipos o valores permitidos de los movimientos financieros, mantén sincronizados el modelo Pydantic y los tipos TypeScript; actualiza también los consumidores y pruebas afectados.

- **Ámbito:** [`routes.py`](../../backend/app/routes.py), [`financial-types.ts`](../../frontend/src/lib/financial-types.ts), cliente y pruebas.
- **Referencias:** el movimiento se define en [`routes.py`](../../backend/app/routes.py#L22) y [`financial-types.ts`](../../frontend/src/lib/financial-types.ts#L5); [`App.tsx`](../../frontend/src/App.tsx#L15) consume la respuesta.

## 7. Cambios en la conexión entre servicios

Cuando cambies una ruta de API, un nombre de servicio o un puerto, revisa conjuntamente cliente, proxy Vite y Docker Compose; actualiza los archivos afectados y verifica la petición desde el navegador.

- **Ámbito:** [`App.tsx`](../../frontend/src/App.tsx), [`vite.config.ts`](../../frontend/vite.config.ts), [`docker-compose.yml`](../../docker-compose.yml) y las rutas o configuración de arranque afectadas.
- **Referencias:** [`App.tsx`](../../frontend/src/App.tsx#L13) construye la URL; [`vite.config.ts`](../../frontend/vite.config.ts#L11) configura el proxy; [`docker-compose.yml`](../../docker-compose.yml#L14) define el servicio backend.
