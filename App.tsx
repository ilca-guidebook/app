import React, { useEffect, useRef, useState } from 'react';
import { I18nManager, Platform } from 'react-native';
import { observer } from 'mobx-react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import 'react-native-gesture-handler';
import Constants from 'expo-constants';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Abel_400Regular } from '@expo-google-fonts/abel';
import { Montserrat_400Regular, Montserrat_500Medium, Montserrat_700Bold } from '@expo-google-fonts/montserrat';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import userStore from '@/stores/userStore';

import { setToken } from './lib/server';

import Screens from './src/screens';

import IcoMoon from './assets/icons/icomoon.ttf';

I18nManager.forceRTL(false);
I18nManager.allowRTL(false);

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

function handleRegistrationError(errorMessage: string) {
  alert(errorMessage);
  throw new Error(errorMessage);
}

async function registerForPushNotificationsAsync() {
  if (Platform.OS === 'android') {
    Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      handleRegistrationError('Permission not granted to get push token for push notification!');
      return;
    }
    const projectId = Constants?.expoConfig?.extra?.eas?.projectId ?? Constants?.easConfig?.projectId;
    if (!projectId) {
      handleRegistrationError('Project ID not found');
    }
    try {
      const pushTokenString = (
        await Notifications.getExpoPushTokenAsync({
          projectId,
        })
      ).data;
      return pushTokenString;
    } catch (e: unknown) {
      handleRegistrationError(`${e}`);
    }
  } else {
    handleRegistrationError('Must use physical device for push notifications');
  }
}

const App = () => {
  const [notification, setNotification] = useState<Notifications.Notification | undefined>(undefined);
  const notificationListener = useRef<Notifications.Subscription>();
  const responseListener = useRef<Notifications.Subscription>();

  const [isGettingToken, setIsGettingToken] = useState(true);
  const [isFetchingPushNotifToken, setIsFetchingPushNotifToken] = useState(true);

  useEffect(() => {
    const initApp = async () => {
      try {
        const token = await AsyncStorage.getItem('token');

        if (!token) {
          return setIsGettingToken(false);
        }

        setToken(token);
      } catch (e) {
        console.log('nitzanDev e', e);
      }

      setIsGettingToken(false);
    };

    initApp();
  }, []);

  useEffect(() => {
    registerForPushNotificationsAsync()
      .then((token) => userStore.setPushToken(token ?? ''))
      .catch((error: any) => console.log('nitzan error', error))
      .finally(() => {
        setIsFetchingPushNotifToken(false);
      });

    notificationListener.current = Notifications.addNotificationReceivedListener((notification) => {
      setNotification(notification);
    });

    responseListener.current = Notifications.addNotificationResponseReceivedListener((response) => {
      console.log(response);
    });

    return () => {
      notificationListener.current && Notifications.removeNotificationSubscription(notificationListener.current);
      responseListener.current && Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, []);

  // eslint-disable-next-line prefer-const
  let [fontsLoaded] = useFonts({
    Abel_400Regular,
    montserrat_400: Montserrat_400Regular,
    montserrat_500: Montserrat_500Medium,
    montserrat_700: Montserrat_700Bold,
    IcoMoon,
  });

  if (!fontsLoaded || isGettingToken || isFetchingPushNotifToken) {
    return null;
  }

  return (
    <>
      <Screens />
      {/* eslint-disable-next-line react/style-prop-object */}
      <StatusBar style="auto" />
    </>
  );
};

export default observer(App);
