import React, { useState, useContext } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  SafeAreaView,
  Platform,
  StatusBar,
  Dimensions,
} from "react-native";
import { restaurantItemsData, recommendedListData } from "../utils/dummyData";
import { CartContext } from "../context/CartContext";
import { Dimensions } from "react-native";
const screenWidth = Dimensions.get("window").width;

const RestaurantDetails = ({ route, navigation }) => {
  const { restaurant } = route.params;
  const { addToCart, saveBuyDetails } = useContext(CartContext);

  const [search, setSearch] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [form, setForm] = useState({ name: "", address: "", phone: "" });

  // filter menu based on search
  const filteredMenu = restaurantItemsData.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  // handle Buy Now button
  const handleBuyNow = (item) => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  // handle submit inside modal
  const handleSubmitBuy = () => {
    const gst = (selectedItem.price * 0.05).toFixed(2); // 5% GST
    const discount = (selectedItem.price * 0.1).toFixed(2); // 10% discount
    const total = (
      selectedItem.price +
      parseFloat(gst) -
      parseFloat(discount)
    ).toFixed(2);

    saveBuyDetails({
      ...form,
      item: selectedItem,
      gst,
      discount,
      total,
    });

    setModalVisible(false);
    navigation.navigate("MainApp", { screen: "Buy" }); // go to BuyDetails tab
  };

  return (
        <SafeAreaView style={styles.safeArea}>

    <View style={styles.container}>
      {/* Restaurant Banner */}
<FlatList
  data={recommendedListData}
  horizontal
  showsHorizontalScrollIndicator={false}
  keyExtractor={(item) => item.id.toString()}
  renderItem={({ item }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() =>
        navigation.navigate("MainApp", {
          screen: "BannerDetails",
          params: { restaurant: item },
        })
      }
    >
      <View style={styles.bannerContainer}>
        <Image
          source={{ uri: item.imageUrl }}
          style={styles.bannerImage}
          resizeMode="cover"
        />
        <View style={styles.bannerOverlay}>
          <Text style={styles.bannerText}>{item.name}</Text>
        </View>
      </View>
    </TouchableOpacity>
  )}
/>
      {/* Search Bar */}
      <TextInput
        style={styles.searchBar}
        placeholder="Search food..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Menu List */}
      <FlatList
        data={filteredMenu}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={true}
        ListHeaderComponent={<Text style={styles.sectionHeading}>Menu</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.menuCard} activeOpacity={0.8}>
            <Image source={{ uri: item.image }} style={styles.menuImage} />
            <View style={styles.menuInfo}>
              {/* Name + Veg/Non-Veg */}
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                <Text style={styles.menuName}>{item.name}</Text>
                <Text
                  style={[
                    styles.tag,
                    { backgroundColor: item.isVeg ? "green" : "red" },
                  ]}
                >
                  {item.isVeg ? "VEG" : "NON-VEG"}
                </Text>
              </View>
              <Text style={styles.menuDesc}>{item.description}</Text>
              <Text style={styles.menuPrice}>₹{item.price}</Text>

              {/* Action Buttons */}
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[styles.actionBtn, { backgroundColor: "#ff8c00" }]}
                  onPress={() => {
                    addToCart(item);
                    navigation.navigate("MainApp", { screen: "Cart" });
                  }}
                >
                  <Text style={styles.btnText}>Add to Cart</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionBtn, { backgroundColor: "#e65c00" }]}
                  onPress={() => handleBuyNow(item)}
                >
                  <Text style={styles.btnText}>Buy Now</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Buy Now Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Enter Details</Text>

            <TextInput
              style={styles.input}
              placeholder="Name"
              value={form.name}
              onChangeText={(val) => setForm({ ...form, name: val })}
            />
            <TextInput
              style={styles.input}
              placeholder="Address"
              value={form.address}
              onChangeText={(val) => setForm({ ...form, address: val })}
            />
            <TextInput
              style={styles.input}
              placeholder="Phone"
              keyboardType="phone-pad"
              value={form.phone}
              onChangeText={(val) => setForm({ ...form, phone: val })}
            />

            <TouchableOpacity style={styles.submitBtn} onPress={handleSubmitBuy}>
              <Text style={styles.btnText}>Submit</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text
                style={{ textAlign: "center", marginTop: 10, color: "red" }}
              >
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
        </SafeAreaView>

  );
};

const styles = StyleSheet.create({
    safeArea: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  
  },
  container: { flex: 1, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", margin: 10 },
  subtitle: { fontSize: 14, color: "#555", marginHorizontal: 10 },
  discount: {
    fontSize: 14,
    color: "red",
    marginHorizontal: 10,
    marginBottom: 10,
  },
bannerContainer: {
    width: screenWidth * 0.85, // 85% of screen width
    height: 220, // proportional height
    borderRadius: 20,
    overflow: "hidden",
    marginHorizontal: 10,
  },
  bannerImage: {
    width: "100%",
    height: "100%",
    borderRadius: 20,
  },
  bannerOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 12,
  },
  bannerText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  searchBar: {
    marginHorizontal: 12,
    marginBottom: 10,
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: "#ccc",
    backgroundColor: "#f9f9f9",
  },

  sectionHeading: { fontSize: 18, fontWeight: "bold", margin: 10 },

  menuCard: {
    flexDirection: "row",
    backgroundColor: "#f9f9f9",
    marginHorizontal: 10,
    marginVertical: 6,
    borderRadius: 10,
    overflow: "hidden",
  },
  menuImage: { width: 90, height: 90 },
  menuInfo: { flex: 1, padding: 10 },
  menuName: { fontSize: 16, fontWeight: "bold", marginRight: 8 },
  menuDesc: { fontSize: 12, color: "#666", marginVertical: 4 },
  menuPrice: { fontSize: 14, fontWeight: "600", color: "#000" },
  tag: {
    fontSize: 10,
    color: "#fff",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 6,
  },

  cartBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  cartText: { fontSize: 16, fontWeight: "600" },
  cartButton: {
    backgroundColor: "#ff6347",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  cartBtnText: { color: "#fff", fontWeight: "bold" },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 8,
    marginHorizontal: 5,
    borderRadius: 8,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
  },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  submitBtn: {
    backgroundColor: "#28a745",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
});

export default RestaurantDetails;
