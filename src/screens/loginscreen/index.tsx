import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { StackActions } from '@react-navigation/native';
import { httpPost, testToken } from '../../utils/http';
import validate from '../../utils/validation';
import LoginView from './view';
import { stringText } from '../../utils/constants/stringsText';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { navigationStringText } from '../../utils/constants/navigationStringText';

import { useDispatch, useSelector } from 'react-redux';
import { fetchData, selectUser } from '../../services/slice/loginSlice';
import { ToastAndroid } from 'react-native';

const Login = (props: any) => {
    const dispatch = useDispatch();
    const { isLoading, error, userData } = useSelector(selectUser);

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
    const [showPassword, setShowPassword] = useState(false);

    const stayLogin = async () => {
        // setLoader(true);
        const usertoken = await AsyncStorage.getItem('AuthToken');
        // const usertoken = testToken;
        if (usertoken !== null) {
            setLoader(false);
            navigation.dispatch(
                StackActions.replace(navigationStringText.NavigationDrawer)
            );
        } else {
            // setLoader(false);
        }
    };

    const handleGoogleSignIn = async () => {
        try {
            const userInfo = await GoogleSignin.signIn();
            const googleCredential = await GoogleSignin.getTokens();
            if (userInfo && googleCredential) {
                const tudipEmailRegex = /@tudip\.com$/;

                const email = userInfo.user.email;

                if (tudipEmailRegex.test(email)) {
                    UserTokenAPI(googleCredential.accessToken);
                } else {
                    GoogleSignin.revokeAccess();
                    GoogleSignin.signOut();
                    errorHandlerClicked(true, 'Please use tudip email only');
                }
            }
        } catch (error: any) {
            // setErrorMsg(JSON.stringify(error));
            console.error('Google Sign-In Error:', error);
            ToastAndroid.show(error.toString(), ToastAndroid.SHORT);
        }
    };

    const UserTokenAPI = (token) => {
        httpPost(`/google-authentication`, { token })
            .then(async (response: any) => {
                const responseData = JSON.parse(response).data;
                ToastAndroid.show(
                    'User SuccessFully Authenticated',
                    ToastAndroid.SHORT
                );
                AsyncStorage.setItem(
                    'AuthToken',
                    responseData.access_token
                ).finally(
                    navigation.dispatch(
                        StackActions.replace(
                            navigationStringText.NavigationDrawer
                        )
                    )
                );
            })
            .catch((err: any) => {
                GoogleSignin.revokeAccess();
                GoogleSignin.signOut();
                ToastAndroid.show(err.toString(), ToastAndroid.SHORT);
                errorHandlerClicked(true, `${err}`);
                //   AsyncStorage.clear();
            });
    };

    useEffect(() => {
        GoogleSignin.configure();
        stayLogin();
    }, []);

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    useEffect(() => {
        const AuthToken = userData?.token;
        if (error) {
            return errorHandlerClicked(true, error);
        }
        if (AuthToken) {
            AsyncStorage.setItem('AuthToken', AuthToken)
                .then(() => {
                    setLoader(isLoading);
                    navigation.dispatch(
                        StackActions.replace('NavigationDrawer')
                    );
                })
                .catch((err) => {
                    setLoader(isLoading);
                });
        }
    }, [userData?.token, isLoading, error]);

    const loggedIn = () => {
        const userNameErrorMessage = validate('Email', userName);
        if (userNameErrorMessage) {
            setEmailError(userNameErrorMessage);
        } else if (userName.length < 1) {
            setEmailError(`${stringText.EmailErrorMessage}`);
        } else if (password.length < 1) {
            setPasswordErrorMessage(`${stringText.PasswordErrorMessage}`);
        } else {
            // setLoader(true);
            const payload = {
                username: userName,
                password: password
            };

            dispatch(fetchData(payload) as any);
            // httpPost('/login', payload)
            //     .then(async (response: any) => {
            //         const AuthToken = await JSON.parse(response).data.token;

            //         if (AuthToken) {
            //             AsyncStorage.setItem('AuthToken', AuthToken)
            //                 .then(() => {
            //                     setLoader(false);
            //                     navigation.dispatch(
            //                         StackActions.replace('NavigationDrawer')
            //                     );
            //                 })
            //                 .catch((err) => {
            //                     setLoader(false);
            //                 });
            //         }
            //     })
            //     .catch((err: any) => {
            //         setLoader(false);
            //         if (
            //             err?.response?.data?.message !== undefined &&
            //             err?.response?.data?.message !== null &&
            //             err?.response?.data?.message !== ''
            //         ) {
            //             errorHandlerClicked(true, err?.response?.data?.message);
            //         } else {
            //             errorHandlerClicked(
            //                 true,
            //                 `${stringText.SomethingWentwrong}`
            //             );
            //         }
            //     });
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

    const toggleShowPassword = () => {
        setShowPassword(!showPassword);
    };

    return (
        <LoginView
            passwordErrorMessage={passwordErrorMessage}
            loader={isLoading ? isLoading : loader}
            emailError={emailError}
            errorHandlerVisibility={errorHandlerVisibility}
            errorHandlerMessage={errorHandlerMessage}
            errorHandlerClicked={errorHandlerClicked}
            getUserName={getUserName}
            getPassWord={getPassWord}
            loggedIn={loggedIn}
            showPassword={showPassword}
            toggleShowPassword={toggleShowPassword}
            onGoogleButtonPress={handleGoogleSignIn}
        />
    );
};

export default Login;
