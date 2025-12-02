import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";

export default function ShopScreen() {
  const [activeCategory, setActiveCategory] = useState("Necklace");

  const categories = ["Necklace", "Earing", "Rings", "Bracelet"];

  const products = [
    { id: 1, name: "Ring", price: "$3,234", image: require("../assets/home.png") },
    { id: 2, name: "Ring", price: "$3,234", image: require("../assets/portfolio.png") },
    { id: 3, name: "Ring", price: "$3,234", image: require("../assets/profile.png") },
    { id: 4, name: "Ring", price: "$3,234", image: require("../assets/shop.png") },
  ];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#fff" }}
      contentContainerStyle={{ paddingBottom: 50 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Small Circles */}
      <View style={styles.circleRow}>
        <View style={styles.circle} />
        <View style={styles.circle} />
      </View>

      {/* OFFER BANNER */}
      <View style={styles.banner}>
        <View>
          <Text style={styles.bannerTitle}>Gold Offer</Text>
          <Text style={styles.bannerPercent}>35%</Text>
        </View>

        <Image
          source={require("../assets/goldBar.png")}
          style={styles.bannerImage}
        />
      </View>

      {/* CATEGORY FILTERS */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
      >
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryBtn,
              activeCategory === cat && styles.categoryActive,
            ]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text
              style={[
                styles.categoryText,
                activeCategory === cat && styles.categoryTextActive,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* PRODUCT GRID */}
      <View style={styles.grid}>
        {products.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={item.image} style={styles.cardImage} />

            <Text style={styles.cardName}>{item.name}</Text>
            <Text style={styles.cardPrice}>{item.price}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  circleRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginRight: 20,
    marginTop: 15,
    gap: 10,
  },
  circle: {
    width: 35,
    height: 35,
    borderRadius: 50,
    backgroundColor: "#e0e0e0",
  },

  banner: {
    width: "90%",
    height: 150,
    backgroundColor: "#000",
    borderRadius: 20,
    alignSelf: "center",
    marginTop: 20,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  bannerTitle: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "600",
  },

  bannerPercent: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 5,
  },

  bannerImage: {
    width: 90,
    height: 90,
    resizeMode: "contain",
  },

  categoryScroll: {
    marginTop: 25,
    paddingLeft: 10,
  },

  categoryBtn: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    marginRight: 12,
    borderRadius: 12,
    backgroundColor: "#efefef",
    borderWidth: 1,
    borderColor: "#ccc",
  },

  categoryActive: {
    backgroundColor: "#fff8e6",
    borderColor: "#f7a600",
  },

  categoryText: {
    fontSize: 14,
    color: "#444",
  },

  categoryTextActive: {
    color: "#f7a600",
    fontWeight: "600",
  },

  grid: {
    width: "90%",
    alignSelf: "center",
    marginTop: 25,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 3 },
  },

  cardImage: {
    width: "100%",
    height: 150,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },

  cardName: {
    marginTop: 8,
    marginLeft: 10,
    fontSize: 14,
    color: "#333",
  },

  cardPrice: {
    marginTop: 2,
    marginLeft: 10,
    color: "#f7a600",
    fontWeight: "700",
    marginBottom: 10,
  },
});
