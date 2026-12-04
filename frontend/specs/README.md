# Contrato de datos del dashboard

Este documento describe la API actual y el uso previsto para las tres funcionalidades. Los tipos compartidos están en [api-types.ts](./api-types.ts), [param-types.ts](./param-types.ts) y [financial-types.ts](../src/lib/financial-types.ts); los estados de interfaz son requisitos de presentación, no campos de respuesta.

Valores comunes: `OperationType = "income" | "outcome"`, `BusinessType = "B2B" | "B2C"` y `Category = "suppliers" | "sales" | "operational" | "administrative" | "others"`. Las fechas son cadenas `YYYY-MM-DD`; los límites opcionales de `DateRangeFilter` son inclusivos y, si se omiten, no restringen ese extremo.

## 1. Filtro de fechas

### Endpoints y parámetros

- `GET /api/metrics/facets`: sin parámetros. Devuelve las opciones y fechas disponibles para los datos completos.
- `GET /api/metrics`: acepta `start_date` y `end_date` opcionales de `DateRangeFilter`, además de `category?: Category` y `operation_type?: OperationType`. Sin filtros, devuelve todos los movimientos. No admite `business_type`.

### Respuestas

- `FacetsResponse`: `operation_types: OperationType[]`, `business_types: BusinessType[]`, `categories: Category[]`, `min_date: string` y `max_date: string`; las dos fechas tienen formato `YYYY-MM-DD`.
- `GET /api/metrics` devuelve `FinancialMovement[]`: cada movimiento contiene `create_date: string` (`YYYY-MM-DD`), `amount: number`, `operation_type: OperationType`, `category: Category` y `business_type: BusinessType`, ordenados por fecha ascendente.

### Casos límite y estados

- Solo inicio filtra desde esa fecha; solo fin filtra hasta esa fecha; ambas acotan el rango y ninguna deja las fechas sin filtrar.
- Un rango sin movimientos devuelve `[]`. Un rango invertido también devuelve `[]` en la implementación actual; la especificación de componentes propone impedir su aplicación y mostrar un error.
- Mientras se cargan facetas, mostrar carga; ante fallo, mostrar error, no un rango vacío. Si la petición de movimientos termina correctamente con `[]`, presentar un estado vacío distinto de carga y error.

## 2. Alertas de anomalías

### Endpoint y parámetros

`GET /api/metrics/alerts` acepta `AlertsParams`:

| Parámetro | Tipo y restricciones | Valor si se omite |
| --- | --- | --- |
| `start_date`, `end_date` | `string`, fecha inclusiva `YYYY-MM-DD` | Sin límite correspondiente |
| `threshold` | `number`, mínimo `0`; proporción | `0.3` |
| `group_by` | `"day" \| "week" \| "month"` | `"month"` |
| `business_type` | `BusinessType` | Ambos tipos |

El brief exige un mínimo de `0.01` para `threshold`; la API acepta valores desde `0`. La interfaz debe aplicar el mínimo del brief, aunque el backend acepte valores menores.

### Respuesta

`AlertsResponse = AlertEntry[]`. Cada entrada contiene `period: string` (`YYYY-MM-DD`, `YYYY-Www` ISO o `YYYY-MM`, según la agrupación), `outcome_total: number` y `baseline_average: number` redondeados a dos decimales, e `increase_ratio: number` redondeado a cuatro decimales. Este último es una proporción: para mostrar un porcentaje se multiplica por 100.

La alerta se genera cuando el incremento de gastos supera estrictamente `threshold` respecto de la media de los períodos anteriores presentes en el resumen filtrado, y dicha media es positiva.

### Casos límite y estados

- El primer período no tiene historial; si no hay media anterior positiva, no se genera alerta. Un incremento exactamente igual al umbral tampoco genera alerta.
- `[]` significa que no se detectaron alertas con esos parámetros; no demuestra que no existan movimientos.
- Mostrar carga mientras se espera, error ante fallo y un vacío explícito solo tras una respuesta satisfactoria sin alertas.

## 3. Comparativa B2B/B2C

### Endpoint y parámetros

`GET /api/metrics/categories/top` acepta `TopCategoriesParams`:

| Parámetro | Tipo y restricciones | Valor si se omite |
| --- | --- | --- |
| `start_date`, `end_date` | `string`, fecha inclusiva `YYYY-MM-DD` | Sin límite correspondiente |
| `operation_type` | `OperationType` | `"outcome"` |
| `limit` | `number` entero entre `1` y `20` | `5` |
| `business_type` | `BusinessType` | Ambos tipos |

Para comparar ingresos se requieren dos peticiones, una con `business_type=B2B` y otra con `business_type=B2C`, ambas con `operation_type=income`, `limit=20` y el mismo rango.

### Respuesta y cálculo

`TopCategoriesResponse = CategoryEntry[]`, ordenado por `total_amount` descendente. Cada entrada contiene `category: Category`, `operation_type: OperationType` y `total_amount: number`, redondeado a dos decimales. No incluye porcentaje ni `business_type`.

El catálogo actual tiene cinco categorías posibles, por lo que `limit=20` cubre todas las categorías de ingresos existentes en cada grupo y rango. Sumar todos los importes devueltos por grupo, incluso los de filas no mostradas; para cada categoría, calcular `total_amount / total de ingresos del grupo * 100`. El cálculo utiliza los importes ya redondeados de la respuesta.

### Casos límite y estados

- Si un grupo devuelve `[]`, mostrar explícitamente que no hay categorías para ese grupo. Si el total es cero, mostrar el porcentaje como no disponible, sin dividir por cero.
- No atribuir un importe a una categoría ausente. Si en el futuro el catálogo excede el límite y la respuesta puede estar truncada, no presentar su suma como total completo: haría falta una respuesta exhaustiva o un total de ingresos por grupo y rango.
- Cada panel tiene carga, error y vacío independientes; un fallo en uno no debe borrar el resultado del otro ni mostrarse como vacío.

## Discrepancias y límites conocidos

- Las categorías no incluyen porcentaje ni tipo de negocio; el porcentaje se calcula en el cliente y el grupo se identifica por el parámetro de cada petición.
- El valor predeterminado de categorías es gastos y no ingresos; la comparativa debe solicitar `income` explícitamente. El límite predeterminado es 5, no una garantía general de respuesta completa.
- `increase_ratio` y `threshold` son proporciones, no porcentajes ya escalados; el brief exige un umbral mínimo de `0.01`, pero la API acepta `0`.
- `/api/metrics` no filtra por `business_type`, aunque cada movimiento lo incluye. Las facetas describen opciones globales, no un filtro aplicado.
