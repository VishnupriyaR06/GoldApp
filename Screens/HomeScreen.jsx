import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import Carousel from "react-native-reanimated-carousel";
import { LinearGradient } from "expo-linear-gradient";
import Slider from "@react-native-community/slider";
import { SafeAreaView } from "react-native-safe-area-context";

const width = Dimensions.get("window").width;

const HomeScreen = () => {
  const data = [1, 2, 3, 4];
  const [cost, setCost] = useState("");
  const [interest, setInterest] = useState(0);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* ScrollView: nestedScrollEnabled must be here */}
      <ScrollView
       style={{ flex: 1 }}
  nestedScrollEnabled={true}
  removeClippedSubviews={false}   // << add this
  showsVerticalScrollIndicator={false}
  keyboardShouldPersistTaps="handled"
  contentContainerStyle={{ paddingBottom: 200 }}
>
        <View style={styles.bgtop}>
          <Text style={styles.bgtxt}>Hi</Text>
          <Text style={styles.name}>Name</Text>

          {/* GOLD CARD */}
          <LinearGradient
            colors={["#F4C542", "#EFAF2E", "#E98F1A"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.goldrate}
          >
            <Text style={styles.goldtxt}>Today Gold Rate</Text>
            <View style={styles.rate}>
              <Image
                source={require("../assets/GoldBar.png")}
                resizeMode="contain"
                style={styles.goldImage}
              />
              <Text style={styles.todayrate}>32,478</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Carousel */}
       <View style={{ marginTop: 20, alignItems: "center" }} pointerEvents="box-none">
  <Carousel
    width={width - 40}
    height={150}
    data={data}
    loop={true}
    autoPlay={false}
    scrollAnimationDuration={800}
    renderItem={({ item }) => (
      <View style={styles.slide}>
        <Text style={styles.slideText}>Slide {item}</Text>
      </View>
    )}
  />
</View>


        {/* Interest Calculator */}
        <View style={styles.card}>
          <Text style={styles.heading}>Calculate Interest</Text>

          <View style={styles.row}>
            <Text style={styles.label}>Cost</Text>
            <Text style={styles.label}>Interest</Text>
          </View>

          <View style={styles.row}>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={cost}
              onChangeText={setCost}
              placeholder="Enter cost"
            />
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={String(interest)}
              onChangeText={(val) => setInterest(Number(val))}
              placeholder="Interest %"
            />
          </View>

          <Slider
            style={{ width: "100%", height: 40 }}
            minimumValue={0}
            maximumValue={100}
            minimumTrackTintColor="#F7A500"
            maximumTrackTintColor="#ddd"
            thumbTintColor="#F7A500"
            value={interest}
            onValueChange={setInterest}
          />

          <TouchableOpacity style={styles.button}>
            <Text style={styles.btnText}>Total Cost</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  bgtop: {
    backgroundColor: "#484848",
    paddingVertical: 20,
  },
  bgtxt: {
    paddingLeft: 20,
    fontSize: 15,
    color: "#fff",
  },
  name: {
    fontSize: 22,
    paddingLeft: 20,
    marginTop: 3,
    color: "#E37200",
    fontWeight: "600",
  },
  goldrate: {
    width: "90%",
    height: 120,
    borderRadius: 20,
    alignSelf: "center",
    padding: 20,
    justifyContent: "center",
    marginTop: 15,
  },
  goldtxt: {
    color: "#ffffff",
    fontSize: 16,
    marginBottom: 10,
    fontWeight: "500",
  },
  rate: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  todayrate: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#fff",
  },
  goldImage: {
    width: 60,
    height: 60,
  },
  section: {
    marginTop: 20,
    alignItems: "center",
  },
  slide: {
    width: width - 40,
    height: 150,
    backgroundColor: "lightblue",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  slideText: {
    fontSize: 22,
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#fff",
    width: "90%",
    padding: 20,
    borderRadius: 20,
    alignSelf: "center",
    marginTop: 25,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
  },

  heading: {
    fontSize: 20,
    color: "#A11616",
    fontWeight: "bold",
    marginBottom: 15,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  label: {
    color: "#444",
    marginBottom: 5,
  },

  input: {
    width: "45%",
    height: 45,
    borderWidth: 1,
    borderColor: "#F8A21A",
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#E78E1E",
    width: "100%",
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
  },

  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
