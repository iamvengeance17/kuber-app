import React, { FC } from 'react';
import styles from './Styles';
import { SafeAreaView, TouchableOpacity, View } from 'react-native';
import RNText from './RNText';
import RNImage from './RNImage';


const ForceUpdatePopup= () => {

    return (
        <>
            <SafeAreaView style={styles.updateParentView}>
                <View style={styles.updateView}>
                <RNText
                            style={styles.updateTitleText}
                        >
                            Update available!
                        </RNText>
                    <RNImage source={require('./../assets/Images/KuberFinalLogo.png')} style={{width:'75%', aspectRatio:1/1}} resizeMode='contain'/>
                    <RNText style={styles.updateMessageText}>
                        To use this app, download the latest version.
                    </RNText>
                    <TouchableOpacity
                        style={{ alignItems:'center'}}
                    >
                        <RNText
                            style={styles.updateButtonText}
                        >
                            UPDATE
                        </RNText>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </>
    )
};

export default ForceUpdatePopup;
