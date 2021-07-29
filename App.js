import React from 'react';
import { I18nManager } from 'react-native';
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Abel_400Regular } from '@expo-google-fonts/abel';

import RootStore from './stores/rootStore';
import { StoreProvider } from './context';
import { HomeStackNavigator, CragsStackNavigator } from './navigator/StackNavigator';
import navigatorOptions from './navigatorConfig';
import Icon from './shared/Icon';

import IcoMoon from './assets/icons/icomoon.ttf';

const store = new RootStore();
const Tab = createMaterialBottomTabNavigator();

I18nManager.forceRTL(false);
I18nManager.allowRTL(false);
export default function App() {
    let [fontsLoaded] = useFonts({
        Abel_400Regular,
        IcoMoon,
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
                    })}
                >
                    <Tab.Screen name="Map" component={HomeStackNavigator} options={navigatorOptions} />
                    <Tab.Screen name="List" component={CragsStackNavigator} options={navigatorOptions} />
                </Tab.Navigator>
            </NavigationContainer>
            <StatusBar style="auto" />
        </StoreProvider>
    );
}
