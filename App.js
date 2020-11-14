import "react-native-gesture-handler";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from "expo-status-bar";
import React from "react";

import rootStore from "./stores/rootStore";
import { StoreProvider } from './context';

import Home from './screens/home';
import Crags from './screens/crags';
import Crag from './screens/crag';
import ClimbingRoute from './screens/climbingRoute';
import Sector from './screens/sector';

import navigatorOptions from './navigatorConfig';

const store = new rootStore();

const Stack = createStackNavigator();


export default function App() {
  return (
    <StoreProvider value={store}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Crags">
          <Stack.Screen name="Home" component={Home} options={navigatorOptions} />
          <Stack.Screen name="Crags" component={Crags} options={navigatorOptions} />
          <Stack.Screen name="Crag" component={Crag} options={navigatorOptions} />
          <Stack.Screen name="Sector" component={Sector} options={navigatorOptions} />
          <Stack.Screen name="ClimbingRoute" component={ClimbingRoute} options={navigatorOptions} />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="auto" />
    </StoreProvider>
  );
}
