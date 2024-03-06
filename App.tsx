import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import {
    SafeAreaView,
    StyleSheet,
    YellowBox,
    LogBox,
    StatusBar,
    View,
    Text,
    ToastAndroid
} from 'react-native';
import Navigation from './src/navigation/Navigation';
import SplashScreen from 'react-native-splash-screen';
import EditServiceRequests from './src/screens/EditServiceRequests';
import EditServiceRequestsView from './src/screens/EditServiceRequests/EditServiceRequestsView';
import DRsOnLeaveScreen from './src/screens/DRsOnLeaveScreen';
import { color } from './src/utils/constants/color';
import { Provider } from 'react-redux';
import { store } from './src/services/createStore';
import { addEventListener } from '@react-native-community/netinfo';
import RNButton from './src/component/RNButton';
import ToggleButton from 'react-native-paper/lib/typescript/src/components/ToggleButton/ToggleButton';
import RNText from './src/component/RNText';
import Spinner from './src/component/Loader';
import RNImage from './src/component/RNImage';

const App = () => {

    LogBox.ignoreAllLogs();
    useEffect(() => {
        SplashScreen.hide();
    }, []);

    const [isConnectedState, setIsConnectedState] = useState<boolean | null>(
        true
    );
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const unsubscribe = addEventListener((state) => {
            setIsConnectedState(state.isConnected && state.isInternetReachable );
        });
        return () => {
            unsubscribe();
        };
    }, []);

    const handelRefrech = () => {
        setIsLoading(true);
        setTimeout(() => {
          unsubscribe();
          setIsLoading(false);
        }, 1000);
        const unsubscribe = addEventListener((state) => {
            setIsConnectedState(state.isConnected);
          });
    };

    return (
        <SafeAreaView style={styles.mainView}>
            <StatusBar backgroundColor={color.WHITE} barStyle="dark-content" />
            <Provider store={store}>
                {isConnectedState ? (
                    <Navigation />
                ) : (
                    <>
                        <View
                            style={{
                                flex: 1,
                                backgroundColor: color.BACKGROUND_COLOR,
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <RNImage source={require("./src/assets/Images/NoInternet.png")}
                            style={{
                                backgroundColor: color.BACKGROUND_COLOR,
                                alignItems: 'center',
                                justifyContent: 'center',width: 110, height: 110 ,}}
                            resizeMode="cover"
                            />
                            {isLoading ? (
                                <Spinner animating={isLoading} />
                            ) : (
                                <>
                                    <Text
                                        style={{
                                            fontSize: 20,
                                            color: color.BLACK
                                        }}
                                    >
                                        No internet
                                    </Text>
                                    <RNButton style={{backgroundColor:color.DARK_BLUE,paddingVertical:10,paddingHorizontal:40,borderRadius:10,marginTop:10}}
                                        handelOnPress={() => handelRefrech()}
                                    >
                                        <RNText style={{color:color.WHITE,fontSize:18}}>Refresh</RNText>
                                    </RNButton>
                                </>
                            )}
                        </View>
                    </>
                )}
            </Provider>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    mainView: {
        flex: 1
    }
});

export default App;
