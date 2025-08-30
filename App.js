import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity, Alert } from 'react-native';

const PRODUCTS = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 59.99,
    image: 'https://via.placeholder.com/100x100.png?text=Headphones',
  },
  {
    id: '2',
    name: 'Smart Watch',
    price: 99.99,
    image: 'https://via.placeholder.com/100x100.png?text=Watch',
  },
  {
    id: '3',
    name: 'Bluetooth Speaker',
    price: 29.99,
    image: 'https://via.placeholder.com/100x100.png?text=Speaker',
  },
];

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    Alert.alert('Added to Cart', `${product.name} has been added to your cart.`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛒 E-Commerce Store</Text>
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.product}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>${item.price.toFixed(2)}</Text>
              <TouchableOpacity
                style={styles.button}
                onPress={() => addToCart(item)}
                activeOpacity={0.8}
              >
                <Text style={styles.buttonText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#181A20',
    paddingTop: 50,
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#FFD600',
    letterSpacing: 1,
    textShadowColor: '#222',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
  },
  product: {
    flexDirection: 'row',
    backgroundColor: '#23262F',
    marginBottom: 18,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#FFD600',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 12,
    marginRight: 18,
    borderWidth: 2,
    borderColor: '#FFD600',
    backgroundColor: '#23262F',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFD600',
    marginBottom: 4,
  },
  price: {
    fontSize: 17,
    color: '#00FFB0',
    marginBottom: 10,
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#00FFB0',
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 8,
    alignSelf: 'flex-start',
    shadowColor: '#FFD600',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#181A20',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },

}); 