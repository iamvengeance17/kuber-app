import AsyncStorage from '@react-native-async-storage/async-storage';
import { StackActions } from '@react-navigation/native';
import { useEffect } from 'react';
import SplashScreen from 'react-native-splash-screen';
import { navigationStringText } from '../../utils/constants/navigationStringText';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import RNText from '../../component/RNText';
import RNImage from '../../component/RNImage';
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
    // return (
    //     <>
    //         <SafeAreaView style={{ flex: 1, backgroundColor: 'lightgray', justifyContent: 'center' }}>
    //             <View style={{ backgroundColor: 'white', width: '90%', alignSelf: 'center', alignItems: 'center', borderRadius: 20, padding:20 }}>
    //             <RNText
    //                         style={{
    //                             textAlign: 'center',
    //                             fontSize: 20,
    //                             color: 'black',
    //                             fontWeight: '500',
    //                             paddingHorizontal: 45,
    //                         }}
    //                     >
    //                         Update available!
    //                     </RNText>
    //                 <RNImage source={require('../../assets/Images/KuberFinalLogo.png')} style={{width:'75%'}} resizeMode='contain'/>
    //                 <RNText style={{
    //                     textAlign: 'center',
    //                     fontSize: 18,
    //                     color: 'black',
    //                     paddingHorizontal: 20,
    //                     paddingVertical: 5,
    //                     borderRadius: 10,
    //                     width: '90%'
    //                 }}>
    //                     To use this app, download the latest version.
    //                 </RNText>
    //                 <TouchableOpacity
    //                     style={{ alignItems:'center'}}
    //                 >
    //                     <RNText
    //                         style={{
    //                             textAlign: 'center',
    //                             fontSize: 18,
    //                             color: 'black',
    //                             fontWeight: '500',
    //                             paddingHorizontal: 45,
    //                             backgroundColor: 'lightblue',
    //                             paddingVertical: 10,
    //                             borderRadius: 10,
    //                             marginTop: 20,
    //                             width: '80%'
    //                         }}
    //                     >
    //                         UPDATE
    //                     </RNText>
    //                 </TouchableOpacity>
    //             </View>

    //         </SafeAreaView>
    //     </>
    // );
};
export default SplashScreenView;
