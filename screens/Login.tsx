import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { Image, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View, ActivityIndicator, Alert } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { StackActions } from '@react-navigation/native';
import { httpPost } from "../utils/http";
import Spinner from '../component/Loader';
import RNKeyboardScrollView from "../component/KeyboardScroolView";

const Login = (props: any) => {

    const { navigation } = props
    const [userName, setUserName] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [incorrectPass, setIncorrectPass] = useState<Boolean>(false)
    const [errorMessage, setErrorMessage] = useState<String>("")
    const [loader, setLoader] = useState(false);

    const stayLogin = async () => {
        setLoader(true)
        const usertoken = await AsyncStorage.getItem('AuthToken')
        if (usertoken !== null) {
            setLoader(false)
            navigation.dispatch(
                StackActions.replace('NavigationDrawer')
            )
        } else {
            setLoader(false)
        }
    }

    useEffect(() => {
        stayLogin()
    }, [])

    const loggedIn = () => {
        setLoader(true)
        const payload =
        {
            "username": userName,
            "password": password
        } 
        httpPost('/api/login', payload)
            .then(async (response: any) => {
                setIncorrectPass(false)
                const AuthToken = await JSON.parse(response).data.token
                // const NameData = await JSON.parse(response).data.name
                
                if (AuthToken) {
                    AsyncStorage.setItem("AuthToken", AuthToken)
                    // AsyncStorage.setItem("NameData", NameData)
                        .then(() => {
                            setLoader(false)
                            navigation.dispatch(
                                StackActions.replace('NavigationDrawer')
                            )
                        })
                        .catch((err) => {
                            setLoader(false)

                        })
                }

            })
            .catch((err) => {
                setLoader(false)                
                if (err.response.data.message === "Incorrect username or password") {
                    setIncorrectPass(true)
                    setErrorMessage(err.response.data.message)
                } else {
                    setIncorrectPass(false)
                }
            })
    }
    const getUserName = (text: string) => {
        setUserName(text)
    }

    const getPassWord = (passWord: string) => {
        setPassword(passWord)
    }

    return (
        <>
            <KeyboardAwareScrollView style={styles.mainView}>
                <View
                    style={styles.mainView}
                >
                    <SafeAreaView
                    >
                        <Image
                            source={require('../Images/logokuber.png')}
                            style={styles.imageView}
                        />
                        <View
                            style={styles.otherLogo}
                        >
                            <View
                                style={styles.MarginView}
                            >
                                <Text
                                    style={styles.textHead}
                                >Email</Text>
                                <TextInput
                                    style={styles.emailId}
                                    returnKeyType='done'
                                    keyboardType='email-address'
                                    onChangeText={(text: string) => getUserName(text)}
                                />
                            </View>
                            <View
                                style={styles.MarginView}
                            >
                                <Text
                                    style={styles.textHead}
                                >Password</Text>
                                <TextInput
                                    style={styles.passWord}
                                    onChangeText={(passWord: string) => getPassWord(passWord)}
                                    autoCapitalize='none'
                                    autoCorrect={false}
                                    secureTextEntry={true}
                                    returnKeyType='go'
                                    placeholderTextColor={'black'}
                                />
                                <View>
                                    <View>
                                        {incorrectPass &&
                                            <Text style={styles.textPass}>{errorMessage && errorMessage}</Text>
                                        }

                                    </View>
                                </View>
                            </View>
                            <View
                                style={styles.logButton}
                            >
                                <TouchableOpacity
                                    style={styles.Button}
                                    onPress={() => loggedIn()}
                                >
                                    <Text
                                        style={styles.textButton}
                                    >Login</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </SafeAreaView>
                </View>
            </KeyboardAwareScrollView>
            <Spinner animating={loader} />

        </>

    )
}

const styles = StyleSheet.create({
    mainView: {
        backgroundColor: '#ececec',
        height: '100%',
        width: '100%',
        padding: 10
    },
    imageView: {
        height: 100,
        width: 230,
        alignSelf: 'center',
        top: 100,
        borderRadius: 5
    },
    emailId: {
        padding: 5,
        borderWidth: 1,
        borderRadius: 5,
        backgroundColor: '#ffffff',
        borderColor: '#58B99D',
        color: 'black'
    },
    passWord: {
        borderWidth: 1,
        padding: 5,
        borderRadius: 5,
        backgroundColor: '#ffffff',
        borderColor: '#58B99D',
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
        backgroundColor: '#58B99D',
        borderRadius: 5,
        borderColor: '#58B99D'
    },
    textButton: {
        textAlign: 'center',
        color: '#ffffff'
    },
    MarginView: {
        margin: 12
    },
    logButton: {
        margin: 15,
        marginBottom: 153
    },
    textHead: {
        marginBottom: 8,
        fontWeight: 'bold',
        color: 'black'
    },
    otherLogo: {
        paddingTop: 200
    },
    textPass: {
        color: "#9D9D9D",
        padding: 5
    }
})

export default Login;