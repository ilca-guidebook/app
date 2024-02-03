import { createStackNavigator } from '@react-navigation/stack';

import Home from '@/screens/Home';
import Crags from '@/screens/Crags';
import Crag from '@/screens/Crag';
import Sector from '@/screens/Sector';
import navigatorOptions from './config';

const Stack = createStackNavigator();

export const HomeStackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={Home} options={navigatorOptions} />
      <Stack.Screen name="Crag" component={Crag} options={navigatorOptions} />
      <Stack.Screen name="Sector" component={Sector} options={navigatorOptions} />
    </Stack.Navigator>
  );
};

export const CragsStackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Crags" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Crags" component={Crags} options={navigatorOptions} />
      <Stack.Screen name="Crag" component={Crag} options={navigatorOptions} />
      <Stack.Screen name="Sector" component={Sector} options={navigatorOptions} />
    </Stack.Navigator>
  );
};

export const OfflineModeStackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Downloaded Content" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Crags" component={Crags} options={navigatorOptions} />
      <Stack.Screen name="Crag" component={Crag} options={navigatorOptions} />
      <Stack.Screen name="Sector" component={Sector} options={navigatorOptions} />
    </Stack.Navigator>
  );
};
