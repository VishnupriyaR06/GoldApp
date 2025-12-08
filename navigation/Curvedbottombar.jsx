import React from "react";
import { View } from "react-native";
import Svg, { Path } from "react-native-svg";

export default function CurvedBottomBar() {
  return (
    <View
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 80,
      }}
    >
      <Svg width="100%" height="100%" viewBox="0 0 400 40">
     <Path
  fill="#ffffff"
  d="
    M0 0
    H130
    C165 0 165 40 200 40
    C235 40 235 0 270 0
    H400
    V90
    H0
    Z
  "
/>

      </Svg>
    </View>
  );
}
