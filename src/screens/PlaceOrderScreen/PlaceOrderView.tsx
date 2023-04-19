import React from 'react';
import { Image, SafeAreaView, Text, View } from 'react-native';
import Spinner from '../../component/Loader';
import ErrorHandlerPopup from '../../component/ErrorHandlerPopup';
import styles from './styles';
import { stringText } from '../../utils/constants/stringsText';

export type Props = {
    orderstatusCompleted: any;
    isblurQRcode: boolean;
    loader: boolean;
    food: any;
    errorHandlerVisibility: any;
    errorHandlerMessage: string;
    errorHandlerClicked: (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => void;
};

const PlaceOrderView = (props: Props) => {
    const {
        orderstatusCompleted,
        isblurQRcode,
        loader,
        food,
        errorHandlerVisibility,
        errorHandlerMessage,
        errorHandlerClicked
    } = props;

    return (
        <>
            <SafeAreaView style={styles.mainView}>
                {orderstatusCompleted !== 'Placed' ? (
                    <>
                        <View style={styles.HederView}>
                            <Text style={styles.HederTittle}>
                                {stringText.OrderCompleted}
                            </Text>
                        </View>
                    </>
                ) : (
                    <>
                        <Text style={styles.textOrder}>
                            {stringText.ScanOrder}
                        </Text>
                        <View style={styles.Img}>
                            {!isblurQRcode && <Spinner animating={loader} />}
                            <Image
                                source={
                                    isblurQRcode
                                        ? require('../../assets/Images/blurQRcode.png')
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

export default PlaceOrderView;
