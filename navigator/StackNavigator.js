import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import Home from '../screens/Home';
import Crags from '../screens/Crags';
import Crag from '../screens/Crag';
import ClimbingRoute from '../screens/ClimbingRoute';
import Sectors from '../screens/Sectors';
import navigatorOptions from '../navigatorConfig';

const Stack = createStackNavigator();

export const HomeStackNavigator = () => {
    return (
        <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={Home} options={navigatorOptions} />
            <Stack.Screen name="Crag" component={Crag} options={navigatorOptions} />
            <Stack.Screen name="Sectors" component={Sectors} options={navigatorOptions} />
            <Stack.Screen name="ClimbingRoute" component={ClimbingRoute} options={navigatorOptions} />
        </Stack.Navigator>
    );
};

export const CragsStackNavigator = () => {
    return (
        <Stack.Navigator initialRouteName="Crags" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Crags" component={Crags} options={navigatorOptions} />
            <Stack.Screen name="Crag" component={Crag} options={navigatorOptions} />
            <Stack.Screen name="Sectors" component={Sectors} options={navigatorOptions} />
            <Stack.Screen name="ClimbingRoute" component={ClimbingRoute} options={navigatorOptions} />
        </Stack.Navigator>
    );
};
