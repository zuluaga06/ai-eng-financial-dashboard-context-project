# Reglas de pruebas

## 6. Pruebas de resultados reales

En las pruebas de comportamiento financiero, comprueba los valores y resultados afectados, incluidos los filtros y casos límite pertinentes; no te limites al código HTTP o a la estructura de la respuesta.

- **Ámbito:** pruebas de [`frontend/src/lib/`](../../frontend/src/lib/) y [`backend/tests/`](../../backend/tests/).
- **Referencias:** [`financial-utils.test.ts`](../../frontend/src/lib/financial-utils.test.ts#L35) compara valores calculados; [`test_routes.py`](../../backend/tests/test_routes.py#L133) muestra una prueba de filtro que solo comprueba éxito y contenido no vacío.
