import React, { useState } from "react";
import { Image, SafeAreaView, StyleSheet, Text, View, } from 'react-native';
import { RadioButtonProps, RadioGroup } from "react-native-radio-buttons-group";

const PlaceOrder = () => {

    const [radiobutton, setRadioButton] = useState<RadioButtonProps[]>([

        {
            id: '1',
            label: 'Dinner',
            value: 'Dinner'
        }
    ]);

    function onPressRadioButton(radioButtonsArray: RadioButtonProps[]) {
        setRadioButton(radioButtonsArray);
    }

    return (
        <SafeAreaView
            style={styles.mainView}
        >
            <View
            >
                <Text
                    style={styles.textOrder}
                >Order Type</Text>
            </View>
            <RadioGroup
                radioButtons={radiobutton}
                onPress={onPressRadioButton}
                containerStyle={styles.containerView}
            />
            <View
            >
                <Text
                    style={styles.textOrder}>Get QR code here</Text>
            </View>
            <View
                style={styles.Img}
            >
                <Image
                    source={require('../Images/qr.png')}
                    style={styles.ImgView}
                />
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    mainView: {
        flex: 1,
        backgroundColor: '#F8F8F8',

    },
    containerView: {
        flexDirection: 'row',
        margin: 16
    },
    textOrder: {
        margin: 16,
        fontSize: 16,
        color: '#2F2F2F'
    },
    Img: {
        borderWidth: 2,
        borderColor: '#58B99D',
        margin: 16
    },
    ImgView: {
        alignSelf: 'center',
        height: 280,
        width: 280,
        margin: 24
    }
})

export default PlaceOrder;