import React from "react";
import { View, Text, StyleSheet, ScrollView,TextInput,Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SchemesScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <ScrollView contentContainerStyle={styles.container}>

        {/* Header */}
        <Text style={styles.header}>Scheme</Text>

       <View style={styles.searchBox}>
  <TextInput
    placeholder="Search Schemes..."
    placeholderTextColor="#7b8794"
    style={styles.searchInput}
  />
  <Image
    source={require("../assets/shop.png")} // ← add your search icon here
    style={styles.searchIcon}
  />
</View>


        {/* Gold Plans Section */}
        <Text style={styles.sectionTitle}>Gold Plans</Text>
        <View style={styles.placeholderBox} />

        {/* All Schemes Section */}
        <Text style={styles.sectionTitle}>All Schemes</Text>
        <View style={styles.placeholderBox} />

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 50,
  },

  header: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#ffffff",
    width: "100%",
    padding: 18,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    marginBottom: 20,
  },

  cardTitle: {
    fontSize: 16,
    color: "#374151",
  },

  sectionTitle: {
    marginTop: 10,
    marginBottom: 8,
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
  },

  placeholderBox: {
    width: "100%",
    height: 160,
    backgroundColor: "#d9d9d9",
    borderRadius: 10,
    marginBottom: 20,
  },
  searchBox: {
  width: "100%",
  backgroundColor: "#ffffff",
  borderRadius: 12,
  flexDirection: "row",
  alignItems: "center",
  paddingHorizontal: 14,
  paddingVertical: 10,
  shadowColor: "#000",
  shadowOpacity: 0.08,
  shadowOffset: { width: 0, height: 2 },
  elevation: 2,
  marginBottom: 20,
},

searchInput: {
  flex: 1,
  fontSize: 15,
  color: "#1f2937",
},

searchIcon: {
  width: 20,
  height: 20,
  tintColor: "#9aa5b1",
},

});
