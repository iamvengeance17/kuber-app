import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import RNText from '../../component/RNText';
import RNImage from '../../component/RNImage';
import styles from './styles';
import { navigationStringText } from '../../utils/constants/navigationStringText';

const ManegerCard: React.FC<{ manegerData: any,navigation:any,handelSetId:any }> = ({ manegerData,navigation,handelSetId }) => {

    return (
        <View style={styles.cardWrapper}>
            <RNText style={styles.cardTitle}>Manager</RNText>
            <TouchableOpacity activeOpacity={0.6} onPress={()=>(handelSetId(manegerData.userId))} style={styles.cardTouch}>
                
            {manegerData?.imagePath && (
                <RNImage
                source={{ uri: manegerData?.imagePath }}
                style={styles.manegerProfileWrapper}
                />
                )}
            <RNText>{manegerData?.employeeName}</RNText>
                </TouchableOpacity>
        </View>
    );
};

export default ManegerCard;
