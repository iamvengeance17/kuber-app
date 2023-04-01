import React, { useState } from "react";
import { Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { color } from "react-native-reanimated";

const Attendance = () => {

    const [selectedButton, setSelectedButton] = useState(0);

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
                    style={[styles.InButton, { backgroundColor: selectedButton == 0 ? '#193C6D' : '#FFFFFF' }]}
                    onPress={() => {
                        setSelectedButton(0);
                    }}
                >
                    <Text
                        style={[styles.InButtonText, { color: selectedButton == 0 ? '#ffffff' : '#193C6D' }]}
                    >In</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.OutButton, { backgroundColor: selectedButton == 1 ? '#193C6D' : '#FFFFFF' }]}
                    onPress={() => {
                        setSelectedButton(1);
                    }}
                >
                    <Text
                        style={[styles.OutButtonText, { color: selectedButton == 1 ? '#ffffff' : '#193C6D' }]}
                    >Out</Text>
                </TouchableOpacity>
            </View>
            <Text
                style={styles.textHead}
            >Get QR code here</Text>
            <View style={styles.ImgView}>
                <Image
                    source={require('../Images/Qrcode.png')}
                    style={styles.qrImg}
                />
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    InButton: {
        borderWidth: 1,
        width: 160,
        height: 48,
        borderRadius: 10,
        borderColor: '#193C6D'
    },
    InButtonText: {
        textAlign: 'center',
        fontSize: 15,
        padding: 10,
        fontFamily:'Poppins-Regular',
    },
    buttonView: {
        justifyContent: 'space-evenly',
        flexDirection: 'row'

    },
    mainView: {
        margin: 16
    },
    OutButton: {
        borderWidth: 1,
        width: 160,
        height: 48,
        borderRadius: 10,
        borderColor: '#193C6D'
    },
    OutButtonText: {
        textAlign: 'center',
        fontSize: 15,
        padding: 10,
        fontFamily:'Poppins-Regular',
    },
    textHead: {
        color: '#2F2F2F',
        fontSize: 15,
        margin: 16,
        fontFamily:'Poppins-Regular',
    },
    qrImg: {
        flex: 1,
        alignSelf: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        height: 280,
        width: 280,
        margin: 25
    },
    ImgView: {
        borderWidth: 1,
        margin: 16,
        height: 327,
        width: 327,
        borderColor: '#193C6D'
    }

})

export default Attendance;