import React from 'react';
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';

import rootStore from './stores/rootStore';
import { StoreProvider } from './context';

import Home from './screens/Home';
import Crags from './screens/Crags';
import Crag from './screens/Crag';
import ClimbingRoute from './screens/ClimbingRoute';
import Sector from './screens/Sector';
import {
    useFonts,
    Heebo_400Regular,
    Heebo_700Bold,
} from '@expo-google-fonts/heebo';

import navigatorOptions from './navigatorConfig';

const store = new rootStore();

const Stack = createStackNavigator();

export default function App() {
    let [fontsLoaded] = useFonts({
        Heebo_400Regular,
        Heebo_700Bold,
    });

    if (!fontsLoaded) {
        return null;
    }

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
