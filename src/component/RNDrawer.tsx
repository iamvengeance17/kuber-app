import React from 'react'
import { View, Image, StyleSheet, Text } from 'react-native';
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
        // paddingHorizontal: 10,
        alignItems: 'center',
    },
    RNDrawerTextStyle: {
        color: 'black',
        // marginLeft: 8,
        fontSize: 15,
        fontFamily:'Poppins-Regular',
    }
})