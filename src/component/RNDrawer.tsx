import React from 'react'
import { View} from 'react-native';
import RNImage from './RNImage';
import RNText from './RNText';
import styles from './Styles';

const RNDrawer = (props: any) => {

    const { label, source } = props;

    return (
        <View style={styles.RNDrawerItemContainer}>
            <RNImage style={{ height: 25, width: 25 }} source={source} />
            <RNText style={styles.RNDrawerTextStyle}>{label}</RNText>
        </View>
    );
};

export default RNDrawer;