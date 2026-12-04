import type { BusinessType, OperationType } from "../src/lib/financial-types";

/** Rango opcional de fechas para los filtros de la API. */
export interface DateRangeFilter {
  /** Fecha inicial inclusiva, cadena con formato YYYY-MM-DD; opcional. */
  start_date?: string;
  /** Fecha final inclusiva, cadena con formato YYYY-MM-DD; opcional. */
  end_date?: string;
}

/** Parámetros de consulta de GET /api/metrics/alerts. */
export interface AlertsParams extends DateRangeFilter {
  /** Umbral de incremento como proporción numérica, mínimo 0; opcional, por defecto 0.3. */
  threshold?: number;
  /** Agrupación temporal: "day", "week" o "month"; opcional, por defecto "month". */
  group_by?: "day" | "week" | "month";
  /** Tipo de negocio: "B2B" o "B2C"; opcional, si se omite incluye ambos. */
  business_type?: BusinessType;
}

/** Parámetros de consulta de GET /api/metrics/categories/top. */
export interface TopCategoriesParams extends DateRangeFilter {
  /** Tipo de operación: "income" u "outcome"; opcional, por defecto "outcome". */
  operation_type?: OperationType;
  /** Número máximo de categorías, entero entre 1 y 20; opcional, por defecto 5. */
  limit?: number;
  /** Tipo de negocio: "B2B" o "B2C"; opcional, si se omite incluye ambos. */
  business_type?: BusinessType;
}
