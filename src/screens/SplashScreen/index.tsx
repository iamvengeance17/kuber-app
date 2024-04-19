import AsyncStorage from '@react-native-async-storage/async-storage';
import { StackActions } from '@react-navigation/native';
import { useEffect } from 'react';
import SplashScreen from 'react-native-splash-screen';
import { navigationStringText } from '../../utils/constants/navigationStringText';
const SplashScreenView = (props: any) => {
    const { navigation } = props;

    useEffect(async () => {
        const usertoken = await AsyncStorage.getItem('AuthToken');
        if (usertoken !== null) {
            navigation.dispatch(
                StackActions.replace(navigationStringText.NavigationDrawer)
            );
        } else {
            navigation.dispatch(
                StackActions.replace(navigationStringText.Login)
            );
        }
        SplashScreen.hide();
    });
};
export default SplashScreenView;
