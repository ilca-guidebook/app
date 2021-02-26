import React from 'react';
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Heebo_400Regular, Heebo_700Bold } from '@expo-google-fonts/heebo';

import rootStore from './stores/rootStore';
import { StoreProvider } from './context';
import { HomeStackNavigator, CragsStackNavigator } from './navigator/StackNavigator';
import navigatorOptions from './navigatorConfig';
import Icon from './shared/Icon';

import iconFont from './assets/icons/icomoon.ttf';

const store = new rootStore();
const Tab = createMaterialBottomTabNavigator();

export default function App() {
    let [fontsLoaded] = useFonts({
        Heebo_400Regular,
        Heebo_700Bold,
        IcoMoon: iconFont,
    });

    if (!fontsLoaded) {
        return null;
    }

    return (
        <StoreProvider value={store}>
            <NavigationContainer>
                <Tab.Navigator
                    screenOptions={({ route }) => ({
                        tabBarIcon: ({ focused, color, size }) => {
                            let iconName;

                            if (route.name === 'Map') {
                                iconName = 'location';
                            } else if (route.name === 'List') {
                                iconName = 'list';
                            }

                            // You can return any component that you like here!
                            return <Icon name={iconName} size={20} color={color} />;
                        },
                    })}>
                    <Tab.Screen name="Map" component={HomeStackNavigator} options={navigatorOptions} />
                    <Tab.Screen name="List" component={CragsStackNavigator} options={navigatorOptions} />
                </Tab.Navigator>
            </NavigationContainer>
            <StatusBar style="auto" />
        </StoreProvider>
    );
}
