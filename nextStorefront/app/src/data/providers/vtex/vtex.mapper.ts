import { Product as DomainProduct } from '../../../domain/entities/product'; // Importa la entidad de dominio
import { Cart } from './vtex.types/vtex.cart.types';
import { VtexOrderForm } from './vtex.types/vtex.orderform.types';
import { VTEXProductClass } from './vtex.types/vtex.product.types';
import { Product as VtexProduct } from './vtex.types/vtex.products.types'; // Importa las interfaces de VTEX

export const mapVtexProductToDomain = (vtexProduct: VtexProduct): DomainProduct => {
  // El primer item se usa para la información por defecto (precio, imagen principal)
  const defaultItem = vtexProduct.items[0];
  const defaultSeller = defaultItem?.sellers.find(s => s.sellerDefault) || defaultItem?.sellers[0];
  const defaultOffer = defaultSeller?.commertialOffer;

  return {
    // --- Datos del Producto Principal ---
    id: vtexProduct.productId,
    name: vtexProduct.productName,
    description: vtexProduct.description,
    slug: vtexProduct.linkText,

    // --- Datos por Defecto (del primer SKU) ---
    images: defaultItem?.images.map(img => img.imageUrl) || [],
    price: defaultOffer?.Price || 0,
    listPrice: defaultOffer?.ListPrice || defaultOffer?.Price || 0,
    available: (defaultOffer?.AvailableQuantity || 0) > 0,

    // Especificaciones de SKU (ej: "Color", "Talle")
    skuSpecifications: vtexProduct.skuSpecifications?.map(spec => ({
      field: { name: spec.field.name },
      values: spec.values.map(val => ({ name: val.name })),
    })) || [],

    // Lista de SKUs (variantes)
    skus: vtexProduct.items.map(item => {
      const seller = item.sellers.find(s => s.sellerDefault) || item.sellers[0];
      const offer = seller?.commertialOffer;
      return {
        sku: item.itemId,
        name: item.nameComplete,
        images: item.images.map(img => ({ url: img.imageUrl, name: img.imageTag })),
        price: offer?.Price || 0,
        listPrice: offer?.ListPrice || offer?.Price || 0,
        available: (offer?.AvailableQuantity || 0) > 0,
        variations: item.variations.map(v => ({
          name: v.name,
          values: v.values,
        })),
      };
    }),
  };
};

export const mapVtexProductDetailToDomain = (vtexProduct: VTEXProductClass): DomainProduct => {
  const productData = vtexProduct;
  const defaultItem = productData.items[0];
  const defaultSeller = defaultItem?.sellers.find(s => s.sellerDefault) || defaultItem?.sellers[0];
  const defaultOffer = defaultSeller?.commertialOffer;

  return {
    // --- Datos del Producto Principal ---
    id: productData.productId,
    name: productData.productName,
    description: productData.description,
    slug: productData.linkText,

    // --- Datos por Defecto (del primer SKU) ---
    images: defaultItem?.images.map(img => img.imageUrl) || [],
    price: defaultOffer?.Price || 0,
    listPrice: defaultOffer?.ListPrice || defaultOffer?.Price || 0,
    available: (defaultOffer?.AvailableQuantity || 0) > 0,

    // Especificaciones de SKU
    skuSpecifications: productData.skuSpecifications?.map(spec => ({
      field: { name: spec.field.name },
      values: spec.values.map(val => ({ name: val.name })),
    })) || [],

    // Lista de SKUs (variantes)
    skus: productData.items.map(item => {
      const seller = item.sellers.find(s => s.sellerDefault) || item.sellers[0];
      const offer = seller?.commertialOffer;
      return {
        sku: item.itemId,
        name: item.nameComplete,
        images: item.images.map(img => ({ url: img.imageUrl, name: img.imageTag })),
        price: offer?.Price || 0,
        listPrice: offer?.ListPrice || offer?.Price || 0,
        available: (offer?.AvailableQuantity || 0) > 0,
        variations: item.variations.map(v => ({ name: v.name, values: v.values })),
      };
    }),
  };
};


/**
 * Convierte la respuesta del OrderForm de VTEX a la entidad de dominio `Cart`.
 * @param orderForm El objeto orderForm de la API de VTEX.
 * @returns Un objeto `Cart` normalizado.
 */
export function mapVtexOrderFormToCart(orderForm: VtexOrderForm): Cart {
  return {
    id: orderForm.orderFormId,
    subtotal: orderForm.value / 100, // VTEX usa centavos
    items: orderForm.items.map(item => ({
      id: item.uniqueId,
      quantity: item.quantity,
      price: item.sellingPrice / 100,
      product: {
        id: item.id,
        name: item.name,
        image: item.imageUrl,
      }
    })),
    // Opcional: Si VTEX proporciona una URL de checkout directa, la mapeas aquí.
    // checkoutUrl: orderForm.checkoutUrl, 
  };
}

// Aquí puedes mover también tus otros mappers como mapVtexProductToDomain para centralizarlos.
