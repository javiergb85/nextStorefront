/**
 * Define las especificaciones de las variantes de un producto.
 * Ejemplo: { field: { name: "Color" }, values: [{ name: "Rojo" }, { name: "Azul" }] }
 */
export interface SkuSpecification {
  field: { name: string };
  values: { name: string }[];
}

/**
 * Representa una combinación específica de SKU (una variante).
 * Contiene toda la información que puede cambiar al seleccionar una variante.
 */
export interface SkuItem {
  sku: string; // ID único de la variante (VTEX: itemId, Shopify: variant.id)
  name: string; // Nombre completo de la variante (ej: "Camisa - Rojo / S")
  images: { url: string; name?: string }[];
  price: number;
  listPrice: number;
  available: boolean;
  /**
   * Define la combinación de esta variante.
   * Ejemplo: [{ name: "Color", values: ["Rojo"] }, { name: "Talle", values: ["S"] }]
   */
  variations: {
    name: string;
    values: string[];
  }[];
}