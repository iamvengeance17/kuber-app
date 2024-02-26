import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { StackActions } from '@react-navigation/native';
import { httpPost } from '../../utils/http';
import validate from '../../utils/validation';
import LoginView from './view';
import { stringText } from '../../utils/constants/stringsText';

import { useDispatch, useSelector } from 'react-redux'
import { fetchData, selectUser } from '../../services/slice/loginSlice';


const Login = (props: any) => {

    const dispatch = useDispatch();
    const { isLoading, error, userData } = useSelector(selectUser);


    const { navigation } = props;

    const [userName, setUserName] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [passwordErrorMessage, setPasswordErrorMessage] = useState<String>('');
    const [loader, setLoader] = useState(false);
    const [emailError, setEmailError] = useState<string>('');
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);
    const [showPassword, setShowPassword] = useState(false);

    const stayLogin = async () => {
        // setLoader(true);
        const usertoken = await AsyncStorage.getItem('AuthToken');
        if (usertoken !== null) {
            // setLoader(false);
            navigation.dispatch(StackActions.replace('NavigationDrawer'));
        } else {
            // setLoader(false);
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

    useEffect(() => {
        const AuthToken = userData?.token;
        
        if (error) {
            
            return errorHandlerClicked(true, error)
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
    }, [userData?.token,isLoading,error]);

    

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
            // httpPost('/api/login', payload)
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
        />
    );
};

export default Login;

