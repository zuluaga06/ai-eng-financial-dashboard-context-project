# Especificación de componentes del dashboard

Propuesta de presentación; no modifica el contrato de la API. Los tipos de datos y parámetros proceden de [api-types.ts](./api-types.ts) y [param-types.ts](./param-types.ts). El contenedor gestiona las peticiones y pasa datos y estados mediante props; los componentes no realizan llamadas por sí mismos. Seguir el estilo de tarjetas, esqueletos y formato monetario existentes.

## 1. `DateRangeFilter`

**Responsabilidad:** permitir seleccionar y aplicar un rango de fechas inclusivo, usando las facetas para indicar el intervalo disponible.

### Props propuestas

| Prop | Tipo | Uso |
| --- | --- | --- |
| `value` | `DateRangeFilter` | Fechas aplicadas actualmente. |
| `onApply` | `(value: DateRangeFilter) => void` | Comunica un rango válido o vacío al contenedor. |
| `facets` | `FacetsResponse \| null` | Fechas mínima y máxima disponibles. |
| `loading` | `boolean` | Indica la carga de facetas. |
| `error` | `string \| null` | Error al obtener las facetas. |

### Presentación y comportamiento

- Tarjeta con título, campos de fecha inicial y final, y acciones **Aplicar** y **Limpiar**. Mostrar el rango disponible de `min_date` a `max_date`.
- Mantener la edición separada del valor aplicado. **Aplicar** emite solo fechas presentes: únicamente inicio, únicamente fin, ambas o `{}` si no hay ninguna. **Limpiar** elimina ambos límites y aplica `{}`.
- Con ambas fechas, los extremos son inclusivos y la misma fecha es válida. Si inicio es posterior a fin, mostrar error asociado a los campos y no aplicar el borrador.
- Al cargar facetas, mostrar un indicador y deshabilitar la edición hasta conocer los límites. Si fallan, mostrar el error sin sustituirlo por datos simulados; no presentar el fallo como un rango vacío.
- Las facetas definen límites disponibles, no un rango seleccionado automáticamente. El valor `{}` representa ausencia de filtro, no ausencia de datos.
- Etiquetas asociadas a los campos, errores identificables por texto y programa, navegación por teclado y anuncio accesible del estado de error. No depender solo del color.

## 2. `AnomalyAlertsTable`

**Responsabilidad:** presentar las alertas de gastos del rango y parámetros seleccionados.

### Props propuestas

| Prop | Tipo | Uso |
| --- | --- | --- |
| `alerts` | `AlertsResponse` | Alertas recibidas para los parámetros activos. |
| `params` | `AlertsParams` | Filtros activos, incluida la agrupación y el rango. |
| `loading` | `boolean` | Indica la carga de alertas. |
| `error` | `string \| null` | Error de la petición. |

### Presentación y comportamiento

- Tarjeta con título y tabla semántica: período, gastos (`outcome_total`), media anterior (`baseline_average`) e incremento. Mostrar `increase_ratio * 100` como porcentaje, no como importe ni como porcentaje ya proporcionado por la API.
- Renderizado: durante la carga mostrar esqueleto o indicador; ante error mostrar mensaje accesible; si termina correctamente con `alerts.length === 0`, mostrar explícitamente **No hay alertas para los filtros seleccionados**. Solo mostrar filas cuando hay datos. No mostrar el vacío durante carga o error.
- Con solo inicio, solo fin o ambas fechas, reflejar el rango abierto o cerrado aplicado; con ninguna, indicar que no hay límites de fecha. Omitir los límites ausentes en los parámetros. Un rango invertido no debe aplicarse.
- Mostrar el período tal como corresponde a `params.group_by` (`day`, `week` o `month`); si se omite, el backend usa `month`. No interpretar una semana ISO como fecha diaria.
- Una lista vacía significa que no se detectaron alertas con esos parámetros, no necesariamente que no existan movimientos. No inventar categorías, severidad ni mensajes provenientes de la API.
- Usar encabezados de columna y una descripción o título accesible; anunciar cambios de estado y conservar la tabla legible en pantallas estrechas.

## 3. `BusinessCategoryComparison`

**Responsabilidad:** comparar las categorías devueltas para B2B y B2C bajo los mismos filtros.

### Props propuestas

| Prop | Tipo | Uso |
| --- | --- | --- |
| `params` | `TopCategoriesParams` | Rango común; para esta comparativa se solicitan ingresos y hasta 20 categorías por grupo. |
| `b2b` | `TopCategoriesResponse` | Categorías devueltas para B2B. |
| `b2c` | `TopCategoriesResponse` | Categorías devueltas para B2C. |
| `b2bLoading`, `b2cLoading` | `boolean` | Carga independiente de cada panel. |
| `b2bError`, `b2cError` | `string \| null` | Error independiente de cada panel. |

### Presentación y comportamiento

- Dos paneles identificados **B2B** y **B2C**, en columnas cuando haya espacio y apilados en pantallas estrechas. Cada fila muestra categoría, `total_amount` y porcentaje calculado.
- Se necesitan **dos peticiones** a `GET /api/metrics/categories/top`: una con `business_type=B2B` y otra con `business_type=B2C`, ambas con `operation_type=income`, `limit=20` y el mismo rango. El contenedor asigna cada respuesta a su panel; el componente no espera un campo `business_type` en las entradas.
- El contrato actual admite cinco categorías posibles y el límite máximo es 20, por lo que cada respuesta incluye todas las categorías de ingresos existentes para su grupo y rango. Calcular el total de ingresos del grupo sumando todos sus valores `total_amount`, incluidos los de filas que no se muestren. Para cada categoría, calcular `total_amount / total de ingresos del grupo * 100`.
- La API redondea cada `total_amount` a dos decimales; el porcentaje se calcula a partir de esos importes devueltos. Si cambia el catálogo y ya no se puede garantizar que la respuesta sea completa, no presentar la suma truncada como total: se necesitaría un total de ingresos completo por grupo y rango o una respuesta exhaustiva.
- Si el total es cero, mostrar el importe y **porcentaje no disponible**, sin dividir por cero. No atribuir un importe a una categoría que no aparece en la respuesta.
- Cada panel renderiza independientemente carga, error, vacío o datos. Si B2B no tiene categorías, mostrar **No hay categorías B2B para los filtros seleccionados**; si B2C no tiene categorías, mostrar el mensaje equivalente para B2C. Si fallan ambos, mostrar ambos errores, no estados vacíos.
- Solo inicio, solo fin, ambas o ninguna fecha se aplican de igual forma en las dos peticiones; los límites ausentes se omiten. No comparar resultados obtenidos con rangos distintos ni aplicar un rango invertido.
- Mostrar importes y porcentajes como texto; no depender solo de color o barras. Usar encabezados claros, estructura de lista o tabla accesible y anuncios de carga y error.

## Decisiones pendientes de confirmación

- Aplicación explícita de fechas frente a actualización inmediata y comportamiento cuando no se pueden cargar las facetas.
- Precisión visual de porcentajes y textos definitivos, manteniendo el idioma y formato coherentes con el dashboard.
