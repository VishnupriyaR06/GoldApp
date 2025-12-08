import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GoldShopScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>

        {/* TOP OFFER BANNER */}
        <View style={styles.banner}>
          <View>
            <Text style={styles.bannerTitle}>Gold Offer</Text>
            <Text style={styles.bannerPercent}>35%</Text>
          </View>
          <Image
            source={require("../assets/GoldBar.png")}
            style={styles.bannerImage}
          />
        </View>

        {/* CATEGORY FILTER */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.categoryRow}>
            <TouchableOpacity style={styles.activeCategory}>
              <Text style={styles.activeCategoryText}>Necklace</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.category}>
              <Text style={styles.categoryText}>Earing</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.category}>
              <Text style={styles.categoryText}>Rings</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.category}>
              <Text style={styles.categoryText}>Bangles</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* PRODUCT GRID */}
        <View style={styles.grid}>

          {/* PRODUCT 1 */}
          <View style={styles.card}>
            <Image
              source={require("../assets/img1.jpg")}
              style={styles.productImage}
            />
            <Text style={styles.productName}>Ring</Text>
            <Text style={styles.productPrice}>$3,234</Text>
          </View>

          {/* PRODUCT 2 */}
          <View style={styles.card}>
            <Image
              source={require("../assets/img2.jpg")}
              style={styles.productImage}
            />
            <Text style={styles.productName}>Ring</Text>
            <Text style={styles.productPrice}>$3,234</Text>
          </View>

          {/* PRODUCT 3 */}
          <View style={styles.card}>
            <Image
              source={require("../assets/img3.jpg")}
              style={styles.productImage}
            />
            <Text style={styles.productName}>Ring</Text>
            <Text style={styles.productPrice}>$3,234</Text>
          </View>

          {/* PRODUCT 4 */}
          <View style={styles.card}>
            <Image
              source={require("../assets/img3.jpg")}
              style={styles.productImage}
            />
            <Text style={styles.productName}>Ring</Text>
            <Text style={styles.productPrice}>$3,234</Text>
          </View>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  /* Banner */
  banner: {
    backgroundColor: "#000",
    padding: 20,
    borderRadius: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  bannerTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },
  bannerPercent: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "800",
    marginTop: 5,
  },
  bannerImage: {
    width: 110,
    height: 80,
    resizeMode: "contain",
  },

  /* Categories */
  categoryRow: {
    flexDirection: "row",
    marginBottom: 25,
  },
  category: {
    backgroundColor: "#eee",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginRight: 12,
  },
  categoryText: {
    color: "#777",
    fontSize: 14,
    fontWeight: "500",
  },
  activeCategory: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#F9A825",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginRight: 12,
  },
  activeCategoryText: {
    color: "#F9A825",
    fontSize: 14,
    fontWeight: "700",
  },

  /* Product cards */
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    marginBottom: 20,
  },

  productImage: {
    width: "100%",
    height: 180,
    borderRadius: 20,
    resizeMode: "cover",
  },

  productName: {
    marginTop: 8,
    fontSize: 14,
    color: "#444",
  },

  productPrice: {
    marginTop: 4,
    fontSize: 16,
    fontWeight: "700",
    color: "#F9A825",
  },
});
