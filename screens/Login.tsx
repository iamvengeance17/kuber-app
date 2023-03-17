import React from "react";
import { Image, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { navigationRef } from "../Routes/Navigation";

const Login = (props: any) => {

    const {navigation} = props

    return (
        <KeyboardAwareScrollView
            style={styles.mainView}
        >
            <SafeAreaView
            >
                <Image
                    source={require('../Images/Kuber.jpg')}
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
                    />
                    <TouchableOpacity>
                        <Text
                            style={styles.forgotText}
                        >Forgot password?</Text>
                    </TouchableOpacity>
                </View>
                <View
                    style={styles.logButton}
                >
                    <TouchableOpacity
                        style={styles.Button}
                        onPress={()=>navigation.navigate('DashBoard')}
                    >
                        <Text
                            style={styles.textButton}
                        >LOGIN</Text>
                    </TouchableOpacity>
                </View>

                </View>
                
            </SafeAreaView>
        </KeyboardAwareScrollView>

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
        height: 75,
        width: 170,
        alignSelf:'center',
        top:100,
        left:10,
        right:10,
        borderRadius:5
    },
    emailId: {
        padding: 5,
        borderWidth: 1,
        borderRadius: 5,
        backgroundColor: '#ffffff',
        borderColor: '#58B99D'
    },
    passWord: {
        borderWidth: 1,
        padding: 5,
        borderRadius: 5,
        backgroundColor: '#ffffff',
        borderColor: '#58B99D'
    },
    forgotText: {
        fontStyle: 'italic',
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
        marginTop: 50
    },
    textHead: {
        marginBottom: 8,
        fontWeight: 'bold'
    },
    otherLogo:{
        paddingTop:200
    }
})

export default Login;