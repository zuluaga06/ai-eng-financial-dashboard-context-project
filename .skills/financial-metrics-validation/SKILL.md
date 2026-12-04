---
name: financial-metrics-validation
description: Valida la correspondencia entre movimientos, KPI, períodos y gráficos del dashboard financiero.
---

# Validación de métricas financieras

## Objetivo
Comprobar que los valores financieros mostrados corresponden a los movimientos recibidos y al período indicado.

## Cuándo utilizarla
Al modificar movimientos, filtros, cálculos, fechas o visualizaciones financieras; también al revisar discrepancias del dashboard.

## Entradas
- Movimientos o fixtures con resultados esperados.
- Período y filtros aplicables.
- Respuesta de la API y resultados calculados o mostrados.

## Procedimiento
1. Identificar el contrato y el conjunto de movimientos utilizado.
2. Calcular independientemente ingresos, gastos, beneficio y margen.
3. Comparar KPI y agrupaciones mensuales con esos resultados.
4. Comprobar el período visible, límites de fecha inclusivos y zonas horarias.
5. Revisar datos vacíos, ingresos cero y margen cero.
6. Ejecutar las pruebas pertinentes y registrar las discrepancias con evidencia.

## Resultados esperados
Informe breve con valores esperados y observados, archivos afectados, pruebas ejecutadas y comprobaciones pendientes.

## Criterios de aceptación
- Los cálculos y períodos coinciden con los datos y filtros aplicables.
- Se cubren los casos límite relevantes con resultados concretos.
- Se distingue lo verificado de lo pendiente.
- Se respetan los contratos y reglas existentes sin inventar requisitos de negocio.
