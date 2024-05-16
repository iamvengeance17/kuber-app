import React, { FC } from 'react';
import { View, Modal, TouchableOpacity } from 'react-native';
import styles from './styles';
import RNText from '../../component/RNText';
import { stringText } from '../../utils/constants/stringsText';
type Props = {
    visible: boolean;
    message: string;
    onClose: (visible: boolean) => void;
};
const Popup: FC<Props> = (props) => {
    const { visible, message, onClose } = props;
    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={() => onClose}
        >
            <View style={styles.popupParentContainer}>
                <View style={styles.popupConatiner}>
                    <RNText style={styles.popupmsgText}>{message}</RNText>
                    <TouchableOpacity onPress={onClose} style={styles.popupBtn}>
                        <RNText style={styles.popupBtnText}>{stringText.Ok}</RNText>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

export default Popup;
