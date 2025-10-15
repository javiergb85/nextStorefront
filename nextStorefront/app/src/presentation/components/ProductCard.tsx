import { Product } from '@/app/src/domain/entities/product';
import { SkuItem } from '@/app/src/domain/entities/product-variant';
import { Link } from 'expo-router';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  // 1. Estado para la variante seleccionada. Inicializamos con la primera variante disponible.
  const [selectedSku, setSelectedSku] = useState<SkuItem | null>(
    product.skus?.[0] ?? null
  );

  // 2. Determinar qué especificación mostrar (ej: "Color"). Usamos la primera por simplicidad.
  const primarySpecification = product.skuSpecifications?.[0];

  // 3. Función para manejar la selección de una variante.
  const handleSelectOption = (optionName: string) => {
    if (!primarySpecification || !product.skus) return;

    // Buscamos la primera variante que coincida con la opción seleccionada.
    // Ej: Si el usuario hace clic en "Blanco", buscamos el primer SKU que tenga "Color": "Blanco".
    const newSku = product.skus.find(sku =>
      sku.variations.some(
        v => v.name === primarySpecification.field.name && v.values.includes(optionName)
      )
    );

    if (newSku) {
      setSelectedSku(newSku);
    }
  };

  // 4. Usamos la información de la variante seleccionada, o los valores por defecto del producto.
  const displayName = selectedSku?.name || product.name;
  const displayPrice = selectedSku?.price ?? product.price;
  const displayListPrice = selectedSku?.listPrice ?? product.listPrice;
  const displayImage = selectedSku?.images?.[0]?.url || product.images[0];
  const isAvailable = selectedSku?.available ?? product.available;

  return (
    <Link href={`/${product.slug}`} asChild>
      <TouchableOpacity style={styles.card}>
        <Image source={{ uri: displayImage }} style={styles.image} resizeMode="cover" />
        
        {/* Renderizar las opciones de la variante */}
        {primarySpecification && (
          <View style={styles.optionsContainer}>
            {primarySpecification.values.map(value => {
              const isSelected = selectedSku?.variations.some(
                v => v.name === primarySpecification.field.name && v.values.includes(value.name)
              );
              return (
                <TouchableOpacity
                  key={value.name}
                  style={[styles.optionButton, isSelected && styles.optionButtonSelected]}
                  onPress={() => handleSelectOption(value.name)}
                >
                  <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                    {value.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        <View style={styles.infoContainer}>
          <Text style={styles.name} numberOfLines={2}>{displayName}</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>${displayPrice.toFixed(2)}</Text>
            {displayListPrice && displayListPrice > displayPrice && (
              <Text style={styles.listPrice}>${displayListPrice.toFixed(2)}</Text>
            )}
          </View>
          {!isAvailable && <Text style={styles.unavailable}>No disponible</Text>}
        </View>
      </TouchableOpacity>
    </Link>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 5,
    backgroundColor: 'white',
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 2,
    maxWidth: '48%',
  },
  image: {
    width: '100%',
    height: 180,
  },
  infoContainer: {
    padding: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: '500',
    height: 40, // Para mantener un tamaño consistente
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2d2d2d',
  },
  listPrice: {
    fontSize: 12,
    color: 'gray',
    textDecorationLine: 'line-through',
    marginLeft: 8,
  },
  unavailable: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    paddingTop: 8,
  },
  optionButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 5,
    marginBottom: 5,
  },
  optionButtonSelected: {
    borderColor: 'black',
    backgroundColor: 'black',
  },
  optionText: {
    fontSize: 12,
    color: '#333',
  },
  optionTextSelected: {
    color: 'white',
  },
});