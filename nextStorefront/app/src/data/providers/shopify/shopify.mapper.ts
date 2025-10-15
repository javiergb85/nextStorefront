import { Product as DomainProduct } from '../../../domain/entities/product'; // Importa la entidad de dominio
import { ShopifyProductClass } from './shopify.types/shopify.product.type';
import { PurpleNode as ShopifyProduct } from './shopify.types/shopify.products.types'; // Importa las interfaces de Shopify


export const mapShopifyProductToDomain = (shopifyProduct: ShopifyProduct): DomainProduct => {
  const firstVariant = shopifyProduct.variants.edges[0]?.node;

  const price = firstVariant?.price.amount ? parseFloat(firstVariant.price.amount) : 0;
  const listPrice = firstVariant?.compareAtPrice?.amount ? parseFloat(firstVariant.compareAtPrice.amount) : price;

  return {
    // --- Datos del Producto Principal ---
    id: shopifyProduct.id,
    name: shopifyProduct.title,
    description: shopifyProduct.descriptionHtml,
    slug: shopifyProduct.handle,

    // --- Datos por Defecto (de la primera variante) ---
    images: shopifyProduct.images.edges.map(edge => edge.node.url),
    price: price,
    listPrice: listPrice,
    available: shopifyProduct.availableForSale,

    // --- Información de Variantes (SKUs) ---
    skuSpecifications: shopifyProduct.options?.map(opt => ({
      field: { name: opt.name },
      values: opt.values.map(val => ({ name: val })),
    })),

    skus: shopifyProduct.variants.edges.map(({ node: variant }) => ({
      sku: variant.id,
      name: variant.title,
      images: variant.image ? [{ url: variant.image.url, name: variant.image.altText || variant.title }] : [],
      price: parseFloat(variant.price.amount),
      listPrice: variant.compareAtPrice ? parseFloat(variant.compareAtPrice.amount) : parseFloat(variant.price.amount),
      available: variant.availableForSale,
      variations: variant.selectedOptions.map(opt => ({
        name: opt.name,
        values: [opt.value],
      })),
    })),
  };
};


export const mapShopifyProductDetailToDomain = (shopifyProduct: ShopifyProductClass): DomainProduct => {

   
  // Correctly access the nested ProductClass object
  const productData = shopifyProduct;
 
  const firstVariant = productData.variants.edges[0]?.node;

  // Shopify prices come as strings. We must convert them to numbers.
  const price = firstVariant?.price.amount ? parseFloat(firstVariant.price.amount) : 0;
  // The `compareAtPrice` field is null in your type definition, so it will fall back to `price`.


  const listPrice = firstVariant?.compareAtPrice?.amount ? parseFloat(firstVariant.compareAtPrice.amount) : price;
   
  return {
    // --- Datos del Producto Principal ---
    id: productData.id,
    name: productData.title,
    description: productData.descriptionHtml,
    slug: productData.handle,

    // --- Datos por Defecto (de la primera variante) ---
    images: productData.images.edges.map(edge => edge.node.url),
    price: price,
    listPrice: listPrice,
    available: productData.availableForSale,

    // --- Información de Variantes (SKUs) ---
    skuSpecifications: productData.options?.map(opt => ({
      field: { name: opt.name },
      values: opt.values.map(val => ({ name: val })),
    })),

    skus: productData.variants.edges.map(({ node: variant }) => ({
      sku: variant.id,
      name: variant.title,
      images: variant.image ? [{ url: variant.image.url, name: variant.image.altText || variant.title }] : [],
      price: parseFloat(variant.price.amount),
      listPrice: variant.compareAtPrice ? parseFloat(variant.compareAtPrice.amount) : parseFloat(variant.price.amount),
      available: variant.availableForSale,
      variations: variant.selectedOptions.map(opt => ({
        name: opt.name,
        values: [opt.value],
      })),
    })),
  };
};