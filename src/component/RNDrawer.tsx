import React from 'react'
import { View, StyleSheet } from 'react-native';
import RNImage from './RNImage';
import RNText from './RNText';

const RNDrawer = (props: any) => {
    const { label, source } = props
    return (
        <View style={Style.RNDrawerItemContainer}>
            <RNImage style={{ height: 25, width: 25 }} source={source} />
            <RNText style={Style.RNDrawerTextStyle}>{label}</RNText>
        </View>
    );
};
export default RNDrawer;

const Style = StyleSheet.create({
    RNDrawerItemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    RNDrawerTextStyle: {
        color: 'black',
        fontSize: 15,
        fontFamily: 'Poppins-Regular',
    }
})