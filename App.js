import React from 'react';
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import { StatusBar } from 'expo-status-bar';

import rootStore from './stores/rootStore';
import { StoreProvider } from './context';

import { HomeStackNavigator, CragsStackNavigator } from './navigator/StackNavigator';

import {
    useFonts,
    Heebo_400Regular,
    Heebo_700Bold,
} from '@expo-google-fonts/heebo';

import navigatorOptions from './navigatorConfig';

const store = new rootStore();

const Tab = createMaterialBottomTabNavigator();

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
                <Tab.Navigator>
                    <Tab.Screen name="Home" component={HomeStackNavigator} options={navigatorOptions} />
                    <Tab.Screen name="Crags" component={CragsStackNavigator} options={navigatorOptions} />
                </Tab.Navigator>
            </NavigationContainer>
            <StatusBar style="auto" />
        </StoreProvider>
    );
}
