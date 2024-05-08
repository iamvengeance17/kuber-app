import React, { FC } from 'react';
import styles from './Styles';
import { Linking, SafeAreaView, TouchableOpacity, View } from 'react-native';
import RNText from './RNText';
import RNImage from './RNImage';
import VersionCheck from 'react-native-version-check';

const ForceUpdatePopup = () => {
    const handleUpdateClick = async () => {
        // Linking.openURL(
        //     // Platform.OS === 'ios'
        //     //     ? VersionCheck.getAppStoreUrl({
        //     //           appID: 'com.tudip.kuberproject'
        //     //       })
        //     //     : VersionCheck.getPlayStoreUrl({
        //     //           packageName:
        //     //               'com.kuberproject'
        //     //       })
        //     VersionCheck.getStoreUrl({ packageName: 'com.kuberproject' })
        // );
        try {
            const storeUrl = await VersionCheck.getStoreUrl({
                packageName: 'com.kuberproject'
            });
            if (storeUrl) {
                await Linking.openURL(storeUrl);
            } else {
                console.error('Store URL is empty');
            }
        } catch (error) {
            console.error('Error opening URL:', error);
        }
    };
    return (
        <SafeAreaView style={styles.updateParentView}>
            <View style={styles.updateView}>
                <RNText style={styles.updateTitleText}>
                    Update available!
                </RNText>
                <RNImage
                    source={require('./../assets/Images/KuberFinalLogo.png')}
                    style={{ width: '75%', aspectRatio: 1 }}
                    resizeMode="contain"
                />
                <RNText style={styles.updateMessageText}>
                    To use this app, download the latest version.
                </RNText>
                <TouchableOpacity
                    style={{ alignItems: 'center' }}
                    onPress={handleUpdateClick}
                >
                    <RNText style={styles.updateButtonText}>UPDATE</RNText>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default ForceUpdatePopup;
