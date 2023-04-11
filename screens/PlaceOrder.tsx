import React, { useEffect, useState } from 'react';
import { Image, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { httpPost } from '../utils/http';
import Spinner from '../component/Loader';
import ErrorHandlerPopup from '../component/ErrorHandlerPopup';
import GetLocation from 'react-native-get-location';
import moment from 'moment';

type Props = {
    navigation: any;
    route: any;
};
const PlaceOrder = (props: Props) => {
    const { navigation } = props;
    const [food, setFood] = useState();
    const [loader, setLoader] = useState(false);
    const [datetoday, setDatetoday] = useState<Date>(new Date());
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] =
        useState<boolean>(false);
    const [isblurQRcode, setIsblurQRcode] = useState<boolean>(false);
    const [orderstatusCompleted, setOrderstatusCompleted] = useState();

    let locationData: any = {};

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    useEffect(() => {
        setLoader(true);
        GoToOrder();
    }, []);

    const GoToOrder = () => {
        GetLocation.getCurrentPosition({
            enableHighAccuracy: true,
            timeout: 60000
        })
            .then((location) => {
                const payload = {
                    order_type: '2',
                    order_date: `${moment(datetoday).format('YYYY-MM-DD')}`,
                    latitude: `${location?.latitude}`,
                    longitude: `${location?.longitude}`
                };
                httpPost('/api/generate_food_qr', payload)
                    .then(async (response: any) => {
                        setFood(JSON.parse(response)?.data?.file_name);
                        setOrderstatusCompleted(
                            JSON.parse(response)?.data?.status
                        );
                        setLoader(false);
                    })
                    .catch((err) => {
                        if (
                            err?.response?.data?.message !== undefined &&
                            err?.response?.data?.message !== null &&
                            err?.response?.data?.message !== ''
                        ) {
                            errorHandlerClicked(
                                true,
                                err?.response?.data?.message
                            );
                        } else {
                            errorHandlerClicked(
                                true,
                                'Something went wrong. Please try again later.'
                            );
                        }
                        setIsblurQRcode(true);
                    });
                return location;
            })
            .catch((error) => {
                errorHandlerClicked(
                    true,
                    'Please confirm your have enabled your device location.'
                );
                setIsblurQRcode(true);
            });
    };

    return (
        <>
            <SafeAreaView style={styles.mainView}>
                {orderstatusCompleted !== 'Placed' ? (
                    <>
                        <View style={styles.HederView}>
                            <Text style={styles.HederTittle}>
                                Your order is already completed.
                            </Text>
                        </View>
                    </>
                ) : (
                    <>
                        <Text style={styles.textOrder}>
                            Please scan code to place order
                        </Text>
                        <View style={styles.Img}>
                            {!isblurQRcode && <Spinner animating={loader} />}
                            <Image
                                source={
                                    isblurQRcode
                                        ? require('../Images/blurQRcode.png')
                                        : { uri: food }
                                }
                                style={styles.ImgView}
                            />
                        </View>
                    </>
                )}
                <ErrorHandlerPopup
                    visible={errorHandlerVisibility}
                    errorHandlerMessage={errorHandlerMessage}
                    errorHandlerClicked={errorHandlerClicked}
                />
            </SafeAreaView>
        </>
    );
};

const styles = StyleSheet.create({
    mainView: {
        flex: 1,
        backgroundColor: '#F8F8F8'
    },
    containerView: {
        flexDirection: 'row',
        margin: 16
    },
    textOrder: {
        marginLeft: 16,
        marginRight: 16,
        fontSize: 14,
        color: '#2F2F2F',
        fontWeight: '400',
        fontFamily: 'Poppins-Regular',
        margin: 20
    },
    Img: {
        borderWidth: 2,
        borderColor: '#193C6D',
        width: 355,
        height: 355,
        alignSelf: 'center',
        borderRadius: 4,
        backgroundColor: 'white',
        marginTop: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    ImgView: {
        alignSelf: 'center',
        height: 255,
        width: 255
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
    },
    textOrderHead: {
        margin: 16,
        color: '#2F2F2F',
        fontSize: 14,
        fontWeight: 'bold',
        fontFamily: 'Poppins-Regular'
    },
    HederTittle: {
        fontSize: 14,
        color: '#2F2F2F',
        fontWeight: '400',
        fontFamily: 'Poppins-Regular'
    },
    HederView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
});

export default PlaceOrder;
