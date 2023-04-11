import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import {
    Image,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { StackActions } from '@react-navigation/native';
import { httpPost } from '../utils/http';
import Spinner from '../component/Loader';
import validate from '../utils/validation';
import ErrorHandlerPopup from '../component/ErrorHandlerPopup';

const Login = (props: any) => {
    const { navigation } = props;
    const [userName, setUserName] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [passwordErrorMessage, setPasswordErrorMessage] =
        useState<String>('');
    const [loader, setLoader] = useState(false);
    const [emailError, setEmailError] = useState<string>('');
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] =
        useState<boolean>(false);

    const stayLogin = async () => {
        setLoader(true);
        const usertoken = await AsyncStorage.getItem('AuthToken');
        if (usertoken !== null) {
            setLoader(false);
            navigation.dispatch(StackActions.replace('NavigationDrawer'));
        } else {
            setLoader(false);
        }
    };

    useEffect(() => {
        stayLogin();
    }, []);

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    const loggedIn = () => {
        const userNameErrorMessage = validate('Email', userName);
        if (userNameErrorMessage) {
            setEmailError(userNameErrorMessage);
        } else if (userName.length < 1) {
            setEmailError('Please Enter Email');
        } else if (password.length < 1) {
            setPasswordErrorMessage('Please Enter Password');
        } else {
            setLoader(true);
            const payload = {
                username: userName,
                password: password
            };
            httpPost('/api/login', payload)
                .then(async (response: any) => {
                    const AuthToken = await JSON.parse(response).data.token;

                    if (AuthToken) {
                        AsyncStorage.setItem('AuthToken', AuthToken)
                            .then(() => {
                                setLoader(false);
                                navigation.dispatch(
                                    StackActions.replace('NavigationDrawer')
                                );
                            })
                            .catch((err) => {
                                setLoader(false);
                            });
                    }
                })
                .catch((err) => {
                    setLoader(false);
                    if (
                        err?.response?.data?.message !== undefined &&
                        err?.response?.data?.message !== null &&
                        err?.response?.data?.message !== ''
                    ) {
                        errorHandlerClicked(true, err?.response?.data?.message);
                    } else {
                        errorHandlerClicked(
                            true,
                            'Something went wrong. Please try again later.'
                        );
                    }
                });
        }
    };

    const getUserName = (text: string) => {
        setEmailError('');
        setPasswordErrorMessage('');
        setUserName(text);
    };

    const getPassWord = (passWord: string) => {
        setEmailError('');
        setPasswordErrorMessage('');
        setPassword(passWord);
    };

    return (
        <>
            <KeyboardAwareScrollView style={styles.mainView}>
                <SafeAreaView>
                    <Image
                        source={require('../Images/KuberFinalLogo.png')}
                        resizeMode="contain"
                        style={styles.imageView}
                    />
                    <View style={styles.otherLogo}>
                        <Text style={styles.textHead}>Email</Text>
                        <View
                            style={[
                                styles.EmailInput,
                                emailError.length > 0 && {
                                    borderColor: '#AF2C1B'
                                }
                            ]}
                        >
                            <Image
                                source={require('../Images/Emailicon.png')}
                                style={styles.EmailIcon}
                            />

                            <TextInput
                                style={styles.emailId}
                                selectionColor="#193C6D"
                                returnKeyType="done"
                                keyboardType="email-address"
                                onChangeText={(text: string) =>
                                    getUserName(text)
                                }
                            />
                        </View>
                        {emailError && (
                            <Text style={styles.textPass}>{emailError}</Text>
                        )}
                        <View style={styles.MarginView}>
                            <Text style={styles.textHead}>Password</Text>
                            <View
                                style={[
                                    styles.EmailInput,
                                    passwordErrorMessage.length > 0 && {
                                        borderColor: '#AF2C1B'
                                    }
                                ]}
                            >
                                <Image
                                    source={require('../Images/Passwordicon.png')}
                                    style={styles.PasswordIcon}
                                />

                                <TextInput
                                    style={styles.passWord}
                                    onChangeText={(passWord: string) =>
                                        getPassWord(passWord)
                                    }
                                    selectionColor="#193C6D"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    secureTextEntry={true}
                                    returnKeyType="go"
                                    placeholderTextColor={'black'}
                                />
                            </View>

                            <View>
                                {passwordErrorMessage && (
                                    <Text style={styles.textPass}>
                                        {passwordErrorMessage}
                                    </Text>
                                )}
                            </View>
                        </View>
                        <View style={styles.logButton}>
                            <TouchableOpacity
                                style={styles.Button}
                                onPress={() => loggedIn()}
                            >
                                <Text style={styles.textButton}>Login</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </SafeAreaView>
            </KeyboardAwareScrollView>
            <Spinner animating={loader} />
            <ErrorHandlerPopup
                visible={errorHandlerVisibility}
                errorHandlerMessage={errorHandlerMessage}
                errorHandlerClicked={errorHandlerClicked}
            />
        </>
    );
};

const styles = StyleSheet.create({
    mainView: {
        backgroundColor: '#ececec',
        height: '100%',
        width: '100%',
        padding: 20
    },
    imageView: {
        height: 65,
        width: 166,
        alignSelf: 'center',
        marginTop: 90
    },
    emailId: {
        flex: 1,
        color: 'black'
    },
    passWord: {
        flex: 1,
        color: 'black'
    },
    forgotText: {
        color: '#C11828',
        margin: 2,
        alignSelf: 'flex-end'
    },
    Button: {
        borderWidth: 1,
        padding: 10,
        width: '100%',
        backgroundColor: '#193C6D',
        borderRadius: 5,
        borderColor: '#193C6D'
    },
    textButton: {
        textAlign: 'center',
        color: '#ffffff',
        fontFamily: 'Poppins-Regular',
        fontWeight: '500',
        fontSize: 18
    },
    MarginView: {
        marginTop: 20
    },
    logButton: {
        marginTop: 95
    },
    textHead: {
        marginBottom: 6,
        color: '#2F2F2F',
        fontFamily: 'Poppins-Regular',
        fontWeight: '400',
        fontSize: 14
    },
    otherLogo: {
        marginTop: 80
    },
    textPass: {
        color: '#9D9D9D',
        paddingVertical: 5,
        fontStyle: 'italic',
        fontWeight: '400',
        fontSize: 12,
        fontFamily: 'Poppins-Regular'
    },
    EmailIcon: {
        width: 20,
        height: 16,
        marginLeft: 8
    },
    EmailInput: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#193C6D',
        height: 40,
        borderRadius: 5
    },
    PasswordIcon: {
        width: 16,
        height: 21,
        marginLeft: 8
    }
});

export default Login;
