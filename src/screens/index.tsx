import React, { useEffect, useState } from 'react';
import { observer } from 'mobx-react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import LottieView from 'lottie-react-native';
import { getNetworkStateAsync } from 'expo-network';

import navigatorOptions from '../../navigator/config';

import globalStore from '@/stores/globalStore';
import userStore from '@/stores/userStore';
import cragStore from '@/stores/cragStore';

import { clearToken, TIMEOUT_ERROR } from '@/lib/server';
import { getUser } from '@/lib/api/user';

import { HomeStackNavigator, CragsStackNavigator, OfflineModeStackNavigator } from '../../navigator/StackNavigator';
import SignIn from './SignIn';
import Icon from '../shared/components/Icon';

import appLoadingAnimation from '../../assets/lottieAnimations/appLoader.json';
import appLoadingAnimation2 from '../../assets/lottieAnimations/appLoader2.json';
import { screenNames } from './consts';
import { View } from 'react-native';

enum ELoaderAnimationStatus {
  LOADING,
  DONE,
}

const Stack = createNativeStackNavigator();
const Tab = createMaterialBottomTabNavigator();
const Screens = () => {
  const [isFetchingData, setIsFetchingData] = useState(true);
  const [loaderAnimationStatus, setLoaderAnimationStatus] = useState<ELoaderAnimationStatus>(
    ELoaderAnimationStatus.LOADING
  );
  const [shouldShowLoader, setShouldShowLoader] = useState(true);

  useEffect(() => {
    if (loaderAnimationStatus === ELoaderAnimationStatus.DONE && !isFetchingData) {
      setShouldShowLoader(false);
    }
  }, [loaderAnimationStatus, isFetchingData]);

  useEffect(() => {
    const initData = async () => {
      try {
        const { user } = await getUser(userStore.pushToken);
        userStore.setUser(user);

        await cragStore.init();
      } catch (e) {
        const { isInternetReachable } = await getNetworkStateAsync();

        if (!isInternetReachable || e.message === TIMEOUT_ERROR) {
          globalStore.setIsOfflineMode(true);
          await cragStore.loadCragsFromStorage();
        } else {
          clearToken();
          setIsFetchingData(false);
        }
      }

      setIsFetchingData(false);
    };

    initData();
  }, []);

  if (shouldShowLoader) {
    if (loaderAnimationStatus === ELoaderAnimationStatus.DONE) {
      return <LottieView style={{ width: '100%', height: '100%' }} source={appLoadingAnimation2} autoPlay loop />;
    }

    return (
      <LottieView
        style={{ width: '100%', height: '100%' }}
        source={appLoadingAnimation}
        autoPlay
        loop={false}
        onAnimationFinish={() => setLoaderAnimationStatus(ELoaderAnimationStatus.DONE)}
      />
    );
  }

  if (!userStore.user.id && !globalStore.isOfflineMode) {
    return (
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen options={{ headerShown: false }} name="SignIn" component={SignIn} />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }

  return (
    <>
      <NavigationContainer>
        <Tab.Navigator
          barStyle={{ backgroundColor: '#4386A0' }}
          screenOptions={({ route }) => ({
            tabBarIcon: ({ color }) => {
              let iconName = '';

              if (route.name === screenNames.map) {
                iconName = 'location';
              } else if (route.name === screenNames.list || route.name === screenNames.offline) {
                iconName = 'list';
              }

              return <Icon name={iconName} size={20} color={color} />;
            },
          })}>
          {globalStore.isOfflineMode ? (
            <Tab.Screen name={screenNames.offline} component={OfflineModeStackNavigator} options={navigatorOptions} />
          ) : (
            <>
              <Tab.Screen name={screenNames.list} component={CragsStackNavigator} options={navigatorOptions} />
              <Tab.Screen name={screenNames.map} component={HomeStackNavigator} options={navigatorOptions} />
            </>
          )}
        </Tab.Navigator>
      </NavigationContainer>
    </>
  );
};

export default observer(Screens);
