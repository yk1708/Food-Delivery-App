import React, { useContext, useMemo } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
  TouchableOpacity,
} from "react-native";
import { CartContext } from "../context/CartContext";

export default function CartScreen() {
  const { cartItems, removeFromCart } = useContext(CartContext);

  const totalPrice = useMemo(
    () => cartItems.reduce((sum, item) => sum + (item.price || 0), 0),
    [cartItems]
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#ff6f61" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>🛒 Your Cart</Text>
      </View>

      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Your cart is empty</Text>
        </View>
      ) : (
        <>
          {/* Cart Items */}
          <FlatList
            data={cartItems}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
            renderItem={({ item, index }) => (
              <View style={styles.card}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.field}>
                    <Text style={styles.label}>🍴 Dish: </Text>
                    {item.name}
                  </Text>

                  <Text style={styles.field}>
                    <Text style={styles.label}>💰 Price: </Text>₹{item.price}
                  </Text>
                </View>

                {/* Delete Button */}
                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => removeFromCart(index)}
                >
                  <Text style={styles.deleteText}>❌</Text>
                </TouchableOpacity>
              </View>
            )}
          />

          {/* Sticky Bottom Bar */}
          <View style={styles.bottomBar}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalPrice}>₹{totalPrice}</Text>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    backgroundColor: "#ff6f61",
    paddingVertical: 18,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  headerText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    letterSpacing: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: { fontSize: 18, color: "#888" },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 3,
    borderLeftWidth: 5,
    borderLeftColor: "#ff6f61",
  },
  label: { fontWeight: "600", color: "#333" },
  field: { fontSize: 16, color: "#444", marginVertical: 4 },
  deleteBtn: {
    marginLeft: 12,
    padding: 6,
  },
  deleteText: { fontSize: 18 },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    elevation: 10,
  },
  totalLabel: { fontSize: 18, fontWeight: "600", color: "#333" },
  totalPrice: { fontSize: 18, fontWeight: "bold", color: "#e24a4aff" },
});
