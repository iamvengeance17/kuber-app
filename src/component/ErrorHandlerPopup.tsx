import React, { FC } from 'react';
import { Modal, View} from "react-native";
import CardView from "react-native-cardview";
import Feather from "react-native-vector-icons/Feather";
import { color } from '../utils/constants/color';
import RNText from './RNText';
import styles from './Styles';

type Props = {
    visible?: boolean,
    errorHandlerMessage: string,
    errorHandlerClicked: (errorHandlerVisibility: boolean, errorHandlerMessage: string) => void
}

const ErrorHandlerPopup: FC<Props> = (props) => {
    const { visible, errorHandlerMessage, errorHandlerClicked } = props;

    if (visible) {
        setTimeout(function () {
            errorHandlerClicked(false, '')
        }, 3000);
    }

    return (
        <Modal transparent={visible}
            visible={visible}
            animationType="fade"
        >
            <View
                style={styles.Errorstyle}>
                <CardView
                    style={styles.ErrorCardView}
                    cardElevation={4}
                    cardMaxElevation={2}
                    cornerRadius={4}>
                    <Feather name="alert-circle" color={color.DARK_RED} size={24} />
                    <RNText style={{ marginTop: 9, color: color.GREY_COLOR, fontFamily: 'Poppins-Regular', fontSize: 12, fontWeight: '400' }}>{errorHandlerMessage}</RNText>
                </CardView>
            </View>
        </Modal>
    )
};

export default ErrorHandlerPopup;
