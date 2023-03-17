import React from "react";
import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Attendance = () => {
    return (
        <SafeAreaView
            style={styles.mainView}
        >
            <Text
                style={styles.textHead}
            >Generate QR code for</Text>
            <View
                style={styles.buttonView}
            >
                <TouchableOpacity
                    style={styles.InButton}
                >
                    <Text
                        style={styles.InButtonText}
                    >In</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.OutButton}>
                    <Text
                        style={styles.OutButtonText}
                    >Out</Text>
                </TouchableOpacity>
            </View>
            <Text
                style={styles.textHead}
            >Get QR code here</Text>
            <Image
                source={require('../Images/Qrcode.png')}
                style={styles.qrImg}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    InButton: {
        borderWidth: 1,
        width: 170,
        height: 48,
        backgroundColor: '#58B99D',
        borderRadius: 10,
        borderColor: '#58B99D'
    },
    InButtonText: {
        textAlign: 'center',
        color: '#FFFFFF',
        fontSize: 15,
        padding: 10
    },
    buttonView: {
        justifyContent: 'space-between',
        flexDirection: 'row',

    },
    mainView: {
        margin: 16
    },
    OutButton: {
        borderWidth: 1,
        width: 170,
        height: 48,
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        borderColor: '#58B99D'
    },
    OutButtonText: {
        textAlign: 'center',
        color: '#58B99D',
        fontSize: 15,
        padding: 10
    },
    textHead: {
        color: '#2F2F2F',
        fontSize: 15,
        padding: 10
    },
    qrImg: {
        alignSelf: 'center',
        borderWidth: 2,
        borderColor: '#58B99D',
        height: 300,
        width: 300,
        padding: 20
    }

})

export default Attendance;