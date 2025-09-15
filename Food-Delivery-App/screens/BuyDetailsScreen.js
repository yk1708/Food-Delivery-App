import React, { useContext } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
} from "react-native";
import { CartContext } from "../context/CartContext";

export default function BuyDetailsScreen() {
  const { buyDetails } = useContext(CartContext);

  if (!buyDetails || buyDetails.length === 0) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        <Text style={styles.emptyText}>🛒 No purchase details yet</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Fix status bar overlap */}
      <StatusBar barStyle="light-content" backgroundColor="#ff6f61" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}> 🛍 Buy Details</Text>
      </View>

      <FlatList
        data={buyDetails}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.field}>
              <Text style={styles.label}>👤 Name: </Text>
              {item.name}
            </Text>

            <Text style={styles.field}>
              <Text style={styles.label}>🏠 Address: </Text>
              {item.address}
            </Text>

            <Text style={styles.field}>
              <Text style={styles.label}>📞 Phone: </Text>
              {item.phone}
            </Text>

            <View style={styles.divider} />

            <Text style={styles.field}>
              <Text style={styles.label}>🍽️ Dish: </Text>
              {item.item?.name}
            </Text>

            <Text style={styles.field}>
              <Text style={styles.label}>💰 Price: </Text>₹{item.item?.price}
            </Text>
          </View>
        )}
      />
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
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 4,
    borderLeftWidth: 5,
    borderLeftColor: "#ff6f61",
  },
  label: { fontWeight: "600", color: "#333" },
  field: { fontSize: 16, color: "#444", marginVertical: 4 },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 10,
  },
});
