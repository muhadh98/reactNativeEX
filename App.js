import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
  Modal,
  Pressable,
  Animated,
} from 'react-native';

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
  const [cartVisible, setCartVisible] = useState(false);
  const scaleAnim = useState(new Animated.Value(1))[0];

  const addToCart = (product) => {
    setCart([...cart, product]);
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 1.2, duration: 120, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 120, useNativeDriver: true }),
    ]).start();
  };

  const getTotal = () =>
    cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);

  return (
    <View style={styles.container}>
      {/* Header with Cart Icon */}
      <View style={styles.header}>
        <Text style={styles.title}>🛒 E-Commerce Store</Text>
        <TouchableOpacity onPress={() => setCartVisible(true)} style={styles.cartIconContainer}>
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <Text style={styles.cartIcon}>🛍️</Text>
            {cart.length > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cart.length}</Text>
              </View>
            )}
          </Animated.View>
        </TouchableOpacity>
      </View>

      {/* Product List */}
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
                activeOpacity={0.85}
              >
                <Text style={styles.buttonText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Cart Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={cartVisible}
        onRequestClose={() => setCartVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>🛍️ Your Cart</Text>
            {cart.length === 0 ? (
              <Text style={styles.emptyCart}>Your cart is empty.</Text>
            ) : (
              <FlatList
                data={cart}
                keyExtractor={(_, idx) => idx.toString()}
                renderItem={({ item }) => (
                  <View style={styles.cartItem}>
                    <Image source={{ uri: item.image }} style={styles.cartImage} />
                    <Text style={styles.cartItemText}>{item.name}</Text>
                    <Text style={styles.cartItemPrice}>${item.price.toFixed(2)}</Text>
                  </View>
                )}
              />
            )}
            <Text style={styles.totalText}>Total: ${getTotal()}</Text>
            <Pressable style={styles.closeButton} onPress={() => setCartVisible(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD600',
    letterSpacing: 1,
    textShadowColor: '#222',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
  },
  cartIconContainer: {
    marginRight: 10,
  },
  cartIcon: {
    fontSize: 32,
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: '#00FFB0',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 1,
    minWidth: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: '#181A20',
    fontWeight: 'bold',
    fontSize: 14,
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
    borderWidth: 1,
    borderColor: '#222',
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
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(24,26,32,0.92)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#23262F',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: 320,
    maxHeight: '70%',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFD600',
    marginBottom: 16,
    textAlign: 'center',
  },
  emptyCart: {
    color: '#888',
    textAlign: 'center',
    marginVertical: 32,
    fontSize: 16,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
    paddingBottom: 8,
  },
  cartImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#FFD600',
  },
  cartItemText: {
    flex: 1,
    color: '#FFD600',
    fontWeight: '600',
    fontSize: 16,
  },
  cartItemPrice: {
    color: '#00FFB0',
    fontWeight: 'bold',
    fontSize: 16,
  },
  totalText: {
    color: '#FFD600',
    fontWeight: 'bold',
    fontSize: 18,
    marginTop: 10,
    textAlign: 'right',
  },
  closeButton: {
    backgroundColor: '#FFD600',
    borderRadius: 8,
    paddingVertical: 10,
    marginTop: 18,
  },
  closeButtonText: {
    color: '#181A20',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
    letterSpacing: 1,

      },
});