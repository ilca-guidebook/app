import "react-native-gesture-handler";

import React from "react";
import { NavigationContainer } from "@react-navigation/native";

// views
import Home from "./screens/home";

export default function App() {
  return (
    <NavigationContainer>
      <Home />
    </NavigationContainer>
  );
}
