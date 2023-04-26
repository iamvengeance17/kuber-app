import React, { FC } from "react";
import { Modal, View, Text, TouchableOpacity } from "react-native";
import CardView from "react-native-cardview";
import { stringText } from "../utils/constants/stringsText";
import styles from "./Styles";

type Props = {
    visible?: boolean;
    removeData: any;
    navigation: any;
    setLogoutPopupVisibility: (visible: boolean) => void;
};

const LogoutPopup: FC<Props> = (props) => {
    const { visible, removeData, navigation, setLogoutPopupVisibility } =
        props;

    return (
        <Modal transparent={visible} visible={visible} animationType="fade">
            <View
                style={styles.LogOutPopup}
            >
                <CardView
                    style={styles.LogOutPopUpCardView}
                    cardElevation={4}
                    cardMaxElevation={2}
                    cornerRadius={4}
                >
                    <Text
                        style={styles.LogOutTextPopup}
                    >
                        {stringText.LogoutTextPopUp}
                    </Text>
                    <View style={styles.LogOutPopUpButtonView}>
                        <TouchableOpacity
                            onPress={() => {
                                setLogoutPopupVisibility(!visible);
                                navigation.goBack('Dashboard');
                            }}
                            style={styles.NoTextView}
                        >
                            <Text
                                style={styles.NoTextStyles}
                            >
                                {stringText.NoText}
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => {
                                setLogoutPopupVisibility(!visible);
                                removeData()
                            }}
                            style={styles.LogOutPopUpYesView}
                        >
                            <Text
                                style={styles.LogOutTextStyles}
                            >
                                {stringText.YesText}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </CardView>
            </View>
        </Modal>
    );
};

export default LogoutPopup;
