import React, { useContext } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from "react-native";
import { CartContext } from "../context/CartContext"; // your context

const BannerDetailsScreen = ({ route }) => {
  const restaurant = route?.params?.restaurant; // safe access
  const { addToCart } = useContext(CartContext);

  if (!restaurant) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>No restaurant data found!</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f0f0f0" }}>

              {/* Header */}
              <View style={styles.header}>
                <Text style={styles.headerText}> 🛍 Banner Details</Text>
              </View>

      <ScrollView
        contentContainerStyle={styles.container}
        style={{ backgroundColor: "transparent" }}
      >
        <Image source={{ uri: restaurant.imageUrl }} style={styles.banner} resizeMode="cover" />
        <Text style={styles.title}>{restaurant.name}</Text>
        <Text style={styles.info}>⭐ {restaurant.rating}</Text>
        <Text style={styles.info}>{restaurant.time} • {restaurant.distance}</Text>
        <Text style={styles.discount}>{restaurant.discount}</Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#4CAF50" }]}
            onPress={() => addToCart(restaurant)}
          >
            <Text style={styles.buttonText}>Add to Cart</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#FF5722" }]}
            onPress={() => alert("Proceeding to Buy Now")}
          >
            <Text style={styles.buttonText}>Buy Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default BannerDetailsScreen;

const styles = StyleSheet.create({
    safeArea: {
    flex: 1,
    backgroundColor: "#fffcfcff", // full page background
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
  container: {
    padding: 16,
    borderRadius: 20,
    margin: 10,
  },
  banner: {
    width: "100%",
    height: 250,
    borderRadius: 20,
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 6,
  },
  info: {
    fontSize: 16,
    color: "#555",
    marginBottom: 4,
  },
  discount: {
    fontSize: 18,
    fontWeight: "600",
    color: "green",
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
