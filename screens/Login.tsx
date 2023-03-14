import React from "react";
import { Image, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const Login = () => {

    return (
        <KeyboardAwareScrollView
            style={styles.mainView}
        >
            <SafeAreaView
            >
                <Image
                    source={require('../Images/login_image.png')}
                    style={styles.imageView}
                />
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
                    >
                        <Text
                            style={styles.textButton}
                        >LOGIN</Text>
                    </TouchableOpacity>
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
        height: 300,
        width: 300,
        margin: 20
    },
    emailId: {
        padding: 5,
        borderWidth: 1,
        borderRadius: 5,
        backgroundColor: '#ffffff',
        borderColor: '#51a58d'
    },
    passWord: {
        borderWidth: 1,
        padding: 5,
        borderRadius: 5,
        backgroundColor: '#ffffff',
        borderColor: '#51a58d'
    },
    forgotText: {
        fontStyle: 'italic',
        color: 'red',
        margin: 2,
        alignSelf: 'flex-end'
    },
    Button: {
        borderWidth: 1,
        padding: 10,
        width: '100%',
        backgroundColor: '#51a58d',
        borderRadius: 5,
        borderColor: '#51a58d'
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
    }
})

export default Login;