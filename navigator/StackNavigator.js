import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

import Home from "../screens/Home";
import Crags from "../screens/Crags";
import Crag from "../screens/Crag";
import ClimbingRoute from "../screens/ClimbingRoute";
import Sector from "../screens/Sector";
import navigatorOptions from "../navigatorConfig";

const Stack = createStackNavigator();

export const HomeStackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={Home} options={navigatorOptions} />
      <Stack.Screen name="Crag" component={Crag} options={navigatorOptions} />
      <Stack.Screen name="Sector" component={Sector} options={navigatorOptions} />
      <Stack.Screen name="ClimbingRoute" component={ClimbingRoute} options={navigatorOptions} />
    </Stack.Navigator>
  );
};

export const CragsStackNavigator = (...props) => {
  console.log("navigation props", props);
  // console.log("navigation props", route.state.routes);
  return (
    <Stack.Navigator initialRouteName="Crags">
      <Stack.Screen name="Crags" component={Crags} options={navigatorOptions} />
      <Stack.Screen name="Crag" component={Crag} options={navigatorOptions} />
      <Stack.Screen name="Sector" component={Sector} options={navigatorOptions} />
      <Stack.Screen name="Route" component={ClimbingRoute} options={navigatorOptions} />
    </Stack.Navigator>
  );
};
