import React, { useEffect, useState } from 'react';
import { observer } from 'mobx-react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import LottieView from 'lottie-react-native';

import navigatorOptions from '../navigator/config';

import userStore from '../stores/userStore';
import cragStore from '../stores/cragStore';

import { clearToken } from '../lib/server';
import { getUser } from '../lib/api/user';

import { HomeStackNavigator, CragsStackNavigator } from '../navigator/StackNavigator';
import SignIn from './SignIn';
import Icon from '../shared/components/Icon';

import appLoadingAnimation from '../assets/lottieAnimations/appLoader.json';
import appLoadingAnimation2 from '../assets/lottieAnimations/appLoader2.json';

const Stack = createNativeStackNavigator();
const Tab = createMaterialBottomTabNavigator();
const Screens = () => {
    const [isFetchingData, setIsFetchingData] = useState(true);
    const [loaderAnimationStatus, setLoaderAnimationStatus] = useState('loading');
    const [shouldShowLoader, setShouldShowLoader] = useState(true);

    useEffect(() => {
        if (loaderAnimationStatus === 'done' && !isFetchingData) {
            setShouldShowLoader(false);
        }
    }, [loaderAnimationStatus, isFetchingData]);

    useEffect(() => {
        const initData = async () => {
            try {
                const { user } = await getUser();
                userStore.setUser(user);

                await cragStore.fetchCrags();

                setIsFetchingData(false);
            } catch (e) {
                console.log('nitzanDev e', e);

                clearToken();
                setIsFetchingData(false);
            }
        };

        initData();
    }, []);

    if (shouldShowLoader) {
        if (loaderAnimationStatus === 'done') {
            return (
                <LottieView
                    source={appLoadingAnimation2}
                    autoPlay
                    loop
                />
            );
        }

        return (
            <LottieView
                source={appLoadingAnimation}
                autoPlay
                loop={false}
                onAnimationFinish={() => setLoaderAnimationStatus('done')}
            />
        );
    }

    if (!userStore.user.id) {
        return (
            <NavigationContainer>
                <Stack.Navigator>
                    <Stack.Screen
                        options={{ headerShown: false }}
                        name="SignIn"
                        component={SignIn} />
                </Stack.Navigator>
            </NavigationContainer>
        )
    }

    return (
        <>
            <NavigationContainer>
                <Tab.Navigator
                    barStyle={{ backgroundColor: '#4386A0' }}
                    screenOptions={({ route }) => ({
                        tabBarIcon: ({ color }) => {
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
                    <Tab.Screen name="List" component={CragsStackNavigator} options={navigatorOptions} />
                    <Tab.Screen name="Map" component={HomeStackNavigator} options={navigatorOptions} />
                </Tab.Navigator>
            </NavigationContainer>
        </>
    );
}

export default observer(Screens);