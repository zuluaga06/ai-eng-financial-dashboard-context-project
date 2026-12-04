import type { BusinessType, Category, OperationType } from "../src/lib/financial-types";

/** Opciones y rango disponibles en GET /api/metrics/facets. */
export interface FacetsResponse {
  /** Lista de tipos de operación: "income" o "outcome". */
  operation_types: OperationType[];
  /** Lista de tipos de negocio: "B2B" o "B2C". */
  business_types: BusinessType[];
  /** Lista de categorías válidas: suppliers, sales, operational, administrative u others. */
  categories: Category[];
  /** Fecha mínima disponible, cadena con formato YYYY-MM-DD. */
  min_date: string;
  /** Fecha máxima disponible, cadena con formato YYYY-MM-DD. */
  max_date: string;
}

/** Alerta de incremento de gastos para un período. */
export interface AlertEntry {
  /** Período como cadena: YYYY-MM-DD, YYYY-Www o YYYY-MM, según la agrupación. */
  period: string;
  /** Total de gastos del período, número redondeado a dos decimales. */
  outcome_total: number;
  /** Media de gastos de períodos anteriores, número redondeado a dos decimales. */
  baseline_average: number;
  /** Incremento respecto a la media, proporción numérica redondeada a cuatro decimales; 0.3 equivale al 30 %. */
  increase_ratio: number;
}

/** Respuesta de GET /api/metrics/alerts: lista de alertas, posiblemente vacía. */
export type AlertsResponse = AlertEntry[];

/** Total de una categoría; la API no devuelve porcentaje ni business_type. */
export interface CategoryEntry {
  /** Categoría: suppliers, sales, operational, administrative u others. */
  category: Category;
  /** Tipo de operación de la categoría: "income" u "outcome". */
  operation_type: OperationType;
  /** Importe total de la categoría, número redondeado a dos decimales. */
  total_amount: number;
}

/** Respuesta de GET /api/metrics/categories/top: lista ordenada por importe descendente. */
export type TopCategoriesResponse = CategoryEntry[];
