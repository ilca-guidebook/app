import React, { useEffect, useState } from 'react';
import { I18nManager } from 'react-native';
import { observer } from 'mobx-react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Abel_400Regular } from '@expo-google-fonts/abel';
import { Montserrat_400Regular, Montserrat_700Bold } from '@expo-google-fonts/montserrat';

import { setToken } from './lib/server';

import Screens from './screens';

import IcoMoon from './assets/icons/icomoon.ttf';

I18nManager.forceRTL(false);
I18nManager.allowRTL(false);

const App = () => {
    const [isGettingToken, setIsGettingToken] = useState(true);

    useEffect(() => {
        const getToken = async () => {
            const token = await AsyncStorage.getItem('token');

            if (token) {
                setToken(token);
            }
            
            setIsGettingToken(false);
        };

        getToken();
    }, []);

    // eslint-disable-next-line prefer-const
    let [fontsLoaded] = useFonts({
        Abel_400Regular,
        'montserrat_400': Montserrat_400Regular,
        'montserrat_700': Montserrat_700Bold,
        IcoMoon,
    });

    if (!fontsLoaded || isGettingToken) {
        return null;
    }

    return (
        <>
            <Screens />
            {/* eslint-disable-next-line react/style-prop-object */}
            <StatusBar style="auto" />
        </>
    );
}

export default observer(App);
