import React from "react";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const investments = [
  { metal: "Gold", amount: "-3,474", weight: "+46g", color: "#EFB12F", trend: "green" },
  { metal: "Silver", amount: "-3,474", weight: "+46g", color: "#C0C0C0", trend: "red" },
  { metal: "Silver", amount: "-3,474", weight: "+46g", color: "#C0C0C0", trend: "green" },
  { metal: "Gold", amount: "-3,474", weight: "+46g", color: "#EFB12F", trend: "green" },
];

export default function PortFolioScreen() {
  return (
   <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
    
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }} contentContainerStyle={{ paddingBottom: 120 }}>
      
      {/* Top Card */}
      <View style={styles.topCard}>
        <Image source={require("../assets/GoldBar.png")} style={styles.goldImage} />
        <View style={{ flex: 1 }}>
          <Text style={styles.topTitle}>Your Gold</Text>
          <Text style={styles.goldWeight}>1.34 kg</Text>
        </View>
      </View>

      {/* LAST INVESTMENTS */}
      <Text style={styles.sectionTitle}>Last Investments</Text>

      {investments.map((item, index) => (
        <View key={index} style={styles.investCard}>
          {/* Left */}
          <View style={styles.leftBox}>
            <Text style={[styles.metalName, { color: item.color }]}>{item.metal}</Text>
            <Image
              source={require("../assets/GoldBar.png")}
              style={styles.smallIcon}
            />
          </View>

          {/* Trend Line */}
          <View style={{ flex: 1, alignItems: "center" }}>
            <View
              style={[
                styles.trendLine,
                { borderColor: item.trend === "green" ? "green" : "red" }
              ]}
            />
          </View>

          {/* Right */}
          <View style={styles.rightBox}>
            <Text style={styles.amount}>{item.amount}</Text>
            <Text style={styles.weight}>{item.weight}</Text>
          </View>
        </View>
      ))}

      {/* Personal Schemes */}
      <Text style={styles.sectionTitle}>Personal Schemes</Text>

      <View style={styles.largeBox} />

    </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  topCard: {
    width: "90%",
    backgroundColor: "#F6A623",
    alignSelf: "center",
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
    flexDirection: "row",
    alignItems: "center"
  },
  goldImage: {
    width: 60,
    height: 60,
    marginRight: 15
  },
  topTitle: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 5
  },
  goldWeight: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff"
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 25,
    marginLeft: 20,
    marginBottom: 10,
    color: "#444"
  },

  investCard: {
    width: "90%",
    backgroundColor: "#fff",
    alignSelf: "center",
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 }
  },

  leftBox: {
    width: 60,
    alignItems: "center"
  },

  metalName: {
    fontSize: 15,
    fontWeight: "600"
  },

  smallIcon: {
    width: 32,
    height: 32,
    marginTop: 4
  },

  trendLine: {
    width: "75%",
    height: 40,
    borderWidth: 2,
    borderRadius: 20,
  },

  rightBox: {
    width: 60,
    alignItems: "flex-end"
  },

  amount: {
    fontSize: 16,
    fontWeight: "600",
    color: "#444"
  },
  weight: {
    color: "#EFB12F",
    marginTop: 3,
    fontSize: 13
  },

  largeBox: {
    width: "90%",
    height: 170,
    backgroundColor: "#e5e5e5",
    alignSelf: "center",
    borderRadius: 15,
    marginTop: 10,
  }
});
