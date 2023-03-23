import React, { useEffect, useState } from "react";
import { Image, SafeAreaView, StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import { RadioButtonProps, RadioGroup } from "react-native-radio-buttons-group";
import DatePicker from 'react-native-date-picker';
import { httpPost } from "../utils/http";

type Props={
    navigation:any,
    route:any
}
const PlaceOrder = (props:Props) => {

    const {navigation} = props
    const [date, setDate] = useState(new Date())
    const [open, setOpen] = useState(false)
    const [food, setFood] = useState();
    
    const [radiobutton, setRadioButton] = useState<RadioButtonProps[]>([

        {
            id: '1',
            label: 'Dinner',
            value: 'Dinner',
            color:'#58B99D',
            labelStyle:{color:'#000'},
            selected:true
        }
    ]);

    function onPressRadioButton(radioButtonsArray: RadioButtonProps[]) {
        setRadioButton(radioButtonsArray);
    }

    useEffect(()=>{
        GoToOrder()
    },[])
    
    const GoToOrder = () => {
    
        const payload = {
            "order_type": "2",
            "order_date": "2023-03-23",
            "latitude": "52.5074° N",
            "longitude": "0.1278° W"
        }

        httpPost('/api/generate_food_qr', payload)
            .then(async(response: any) => {
                setFood(JSON.parse(response).data.file_name )
                console.log(response);
                

            }).catch((err) => {
                console.log(err)
                Alert.alert("Something went wrong")
            })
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
            <DatePicker
                modal
                open={open}
                date={date}
                onConfirm={(date) => {
                    setOpen(false)
                    setDate(date)
                }}
                onCancel={() => {
                    setOpen(false)
                }}
                mode='date'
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
                    source={{uri:food}}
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
    },
    TextImg1: {
        flexDirection: 'column',
        justifyContent: 'flex-start'
    },
    inputText: {
        borderWidth: 1,
        borderColor: '#58B99D',
        width: 120,
        height: 40,
        borderRadius: 5,
        backgroundColor: '#ffffff',
        marginTop: 20,
        marginLeft: 16
    },
    calenderView: {
        padding: 10,
        height: 40,
        width: 50,
        marginLeft: 5
    },
    CalenderText: {
        marginLeft: 16,
        fontSize: 16,
        color: '#2F2F2F'
    }
})

export default PlaceOrder;