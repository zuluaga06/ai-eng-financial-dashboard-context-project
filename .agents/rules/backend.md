# Reglas de backend

## 4. Patrón de rutas FastAPI

Para nuevas rutas de métricas, sigue el patrón existente de `APIRouter`, parámetros tipados con `Query`, modelos Pydantic y `response_model` apropiado. Registra cualquier router nuevo en la aplicación.

- **Ámbito:** [`backend/app/`](../../backend/app/).
- **Referencias:** [`routes.py`](../../backend/app/routes.py#L248) declara una ruta con parámetros tipados y modelo de respuesta; [`main.py`](../../backend/app/main.py#L14) registra el router.

## 5. Filtros compartidos y fechas inclusivas

Reutiliza los filtros compartidos de movimientos. Al modificarlos, conserva la inclusión de `start_date` y `end_date`, salvo que se solicite un cambio explícito de contrato, y prueba las rutas afectadas.

- **Ámbito:** [`routes.py`](../../backend/app/routes.py) y [`test_routes.py`](../../backend/tests/test_routes.py).
- **Referencias:** [`routes.py`](../../backend/app/routes.py#L107) implementa límites inclusivos y [`routes.py`](../../backend/app/routes.py#L125) añade categoría y tipo de operación; [`test_routes.py`](../../backend/tests/test_routes.py#L19) comprueba los extremos.
