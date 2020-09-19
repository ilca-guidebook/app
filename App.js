import "react-native-gesture-handler";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from "expo-status-bar";
import React from "react";

import rootStore from "./stores/rootStore"
import { StoreProvider } from './context'

import Home from './screens/home'
import Crags from './screens/crags'

const store = new rootStore();

const Stack = createStackNavigator();

const config = {
  animation: 'spring',
  config: {
    stiffness: 1000,
    damping: 500,
    mass: 3,
    overshootClamping: true,
    restDisplacementThreshold: 0.01,
    restSpeedThreshold: 0.01,
  },
};

export default function App() {
  return (
    <StoreProvider value={store}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={Home} options={{
            transitionSpec: {
              open: config,
              close: config,
            },
          }}/>
          <Stack.Screen name="Crags" component={Crags} options={{
            transitionSpec: {
              open: config,
              close: config,
            },
          }} />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="auto" />
    </StoreProvider>
  );
}
