import { useStorefront } from '@/app/src/context/storefront.context';
import { useProducts } from '@/app/src/hooks/useProducts';
import React from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text } from 'react-native';
import { ProductCard } from '../components/ProductCard';

interface ProductListScreenProps {
  searchInput: any;
  loadNextPage: () => void;
}

export default function ProductListScreen({ searchInput, loadNextPage }: ProductListScreenProps) {
  const { provider } = useStorefront();
  
  // Usamos el hook useProducts para obtener los productos
  const { products, isLoading, isError, hasMore, loadMore } = useProducts({
    provider,
    initialSearchInput: searchInput,
  });

  if (isLoading && products.length === 0) {
    return <ActivityIndicator size="large" style={styles.centered} />;
  }

  if (isError) {
    return <Text style={styles.centered}>Error al cargar los productos.</Text>;
  }

  if (products.length === 0) {
    return <Text style={styles.centered}>No se encontraron productos.</Text>;
  }

  const handleLoadMore = () => {
    if (hasMore) {
      loadMore();
    }
  };

  return (
    <FlatList
      data={products}
      renderItem={({ item }) => <ProductCard product={item} />}
      keyExtractor={(item) => item.id}
      numColumns={2}
      contentContainerStyle={styles.container}
      onEndReached={handleLoadMore}
      onEndReachedThreshold={0.5}
      ListFooterComponent={isLoading ? <ActivityIndicator style={{ marginVertical: 20 }} /> : null}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 5,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});