import React, { useEffect, useState } from 'react';
import { I18nManager } from 'react-native';
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Abel_400Regular } from '@expo-google-fonts/abel';
import { Montserrat_400Regular, Montserrat_700Bold } from '@expo-google-fonts/montserrat';
import LottieView from 'lottie-react-native';

import { getCrags } from './lib/api/crags';
import ObservableCragStore from './stores/cragStore';
import { HomeStackNavigator, CragsStackNavigator } from './navigator/StackNavigator';
import navigatorOptions from './navigatorConfig';
import Icon from './shared/Icon';

import IcoMoon from './assets/icons/icomoon.ttf';
import appLoadingAnimation from './assets/lottieAnimations/appLoader.json';
import appLoadingAnimation2 from './assets/lottieAnimations/appLoader2.json';

const Tab = createMaterialBottomTabNavigator();

I18nManager.forceRTL(false);
I18nManager.allowRTL(false);
const App = () => {
    const [isFetchingData, setIsFetchingData] = useState(true);
    const [loaderAnimationStatus, setLoaderAnimationStatus] = useState('loading');
    const [shouldShowLoader, setShouldShowLoader] = useState(true);

    useEffect(() => {
        const fetchCrags = async () => {
            const data = await getCrags();
            const locations = {};
            data.forEach((crag) => {
                if (locations[crag.location.area]) {
                    locations[crag.location.area].push(crag);
                } else {
                    locations[crag.location.area] = [crag];
                }
            });

            const crags = Object.entries(locations).map(([location, cragsList]) => ({
                location,
                crags: cragsList,
            }));

            ObservableCragStore.setCrags(crags);
            setIsFetchingData(false);
        }

        fetchCrags();
    }, []);

    useEffect(() => {
        if (loaderAnimationStatus === 'done' && !isFetchingData) {
            setShouldShowLoader(false);
        }
    }, [loaderAnimationStatus, isFetchingData]);
    
    // eslint-disable-next-line prefer-const
    let [fontsLoaded] = useFonts({
        Abel_400Regular,
        'montserrat_400': Montserrat_400Regular,
        'montserrat_700': Montserrat_700Bold,
        IcoMoon,
    });

    if (!fontsLoaded) {
        return null;
    }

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
            { /* eslint-disable-next-line react/style-prop-object */ }
            <StatusBar style="auto" />
        </>
    );
}

export default App;
