import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import {
    SafeAreaView,
    StyleSheet,
    LogBox,
    StatusBar,
    View,
    Text,
    Platform
} from 'react-native';
import Navigation from './src/navigation/Navigation';
import SplashScreen from 'react-native-splash-screen';
import { color } from './src/utils/constants/color';
import { addEventListener } from '@react-native-community/netinfo';
import RNButton from './src/component/RNButton';
import RNText from './src/component/RNText';
import Spinner from './src/component/Loader';
import RNImage from './src/component/RNImage';
import VersionCheck from 'react-native-version-check';
import ForceUpdatePopup from './src/component/ForceUpdatePopup';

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
            setIsConnectedState(state.isConnected && state.isInternetReachable);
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
    const [updated, setUpdated] = useState<boolean>(false);

    useEffect(() => {
        const checkAppVersion = async () => {
            try {
                const latestVersion =
                    Platform.OS === 'ios'
                        ? await fetch(
                              `https://itunes.apple.com/in/lookup?bundleId=com.tudip.kuberproject`
                          )
                              .then((r) => r.json())
                              .then((res) => {
                                  return res?.results[0]?.version;
                              })
                        : await VersionCheck.getLatestVersion({
                              provider: 'playStore',
                              packageName: 'com.kuberproject',
                              ignoreErrors: true
                          });

                const currentVersion = VersionCheck.getCurrentVersion();

                if (latestVersion > currentVersion) {
                    setUpdated(true);
                } else {
                    setUpdated(false);
                    // App is up-to-date; proceed with thsee app
                }
            } catch (error) {
                // Handle error while checking app version
                console.error('Error checking app version:', error);
            }
        };

        checkAppVersion();
    }, []);

    return (
        <SafeAreaView style={styles.mainView}>
            {updated && <ForceUpdatePopup />}
            <StatusBar backgroundColor={color.WHITE} barStyle="dark-content" />
            {isConnectedState ? (
                <Navigation />
            ) : (
                <>
                    <View
                        style={{
                            flex: 1,
                            backgroundColor: color.BACKGROUND_COLOR,
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <RNImage
                            source={require('./src/assets/Images/NoInternet.png')}
                            style={{
                                backgroundColor: color.BACKGROUND_COLOR,
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: 110,
                                height: 110
                            }}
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
                                <RNButton
                                    style={{
                                        backgroundColor: color.DARK_BLUE,
                                        paddingVertical: 10,
                                        paddingHorizontal: 40,
                                        borderRadius: 10,
                                        marginTop: 10
                                    }}
                                    handelOnPress={() => handelRefrech()}
                                >
                                    <RNText
                                        style={{
                                            color: color.WHITE,
                                            fontSize: 18
                                        }}
                                    >
                                        Refresh
                                    </RNText>
                                </RNButton>
                            </>
                        )}
                    </View>
                </>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    mainView: {
        flex: 1
    }
});

export default App;
