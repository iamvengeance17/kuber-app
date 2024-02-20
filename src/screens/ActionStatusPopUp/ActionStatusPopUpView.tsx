import React, { FC } from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import { Card, Icon } from '@rneui/themed';
import { stringText } from '../../utils/constants/stringsText';
import styles from '../../component/Styles';
import RNText from '../../component/RNText';


export type Props = {
    visible?: boolean;
    navigation: any;
    setActionPopupVisibility: (visible: boolean) => void;
    employeeName : string
};

const ActionStatusPopUpView: FC<Props> = (props) => {

    const { visible, navigation, setActionPopupVisibility , employeeName} = props;
    

    return (
        <Modal transparent={visible} visible={visible} animationType="fade">
            <View style={styles.LogOutPopup}>
                 <Card wrapperStyle={{alignItems:'center'}} containerStyle={[styles.LogOutPopUpCardView, { elevation:4,padding:0,borderRadius:4,margin:0 }]}>
                    <RNText
                        style={styles.LogOutTextPopup}
                    >
                        {stringText.AreYouSureWantToReject} {employeeName} {stringText.Leave}
                    </RNText>
                    <View style={styles.LogOutPopUpButtonView}>
                        <TouchableOpacity
                            onPress={() => (
                                setActionPopupVisibility(!visible)
    )}
                            style={styles.NoTextView}
                        >
                            <RNText
                                style={styles.NoTextStyles}
                            >
                                {stringText.Cancel}
                            </RNText>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => {
                                setActionPopupVisibility(!visible);
                            }}
                            style={styles.LogOutPopUpYesView}
                        >
                            <RNText
                                style={styles.LogOutTextStyles}
                            >
                                {stringText.Ok}
                            </RNText>
                        </TouchableOpacity>
                    </View>
                </Card>
            </View>
        </Modal>
    );
};

export default ActionStatusPopUpView;
