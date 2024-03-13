import React from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import RNText from '../../component/RNText';
import styles from './styles';
import RNImage from '../../component/RNImage';

const DRListCard: React.FC<{ empData: any,handelSetId:any }> = ({ empData,handelSetId }) => {
    return (
        <View style={styles.cardWrapper}>
           
            <RNText style={styles.cardTitle}> {empData?.first_name}' DRs : </RNText>
            <View style={styles.drsListWrapper}>

                {empData?.DRSEmployees?.DRs?.map((data: any, index: any) => (
                    <TouchableOpacity activeOpacity={0.6} onPress={()=>handelSetId(data?.userId)} style={{flexDirection:'row',alignItems:'center',marginVertical:6,gap:20}}>
                        <RNImage
                            source={{ uri: empData?.managerImageURL }}
                            style={styles.manegerProfileWrapper}
                        />
                        <View style={{gap:4}}>
                            <RNText>{data?.employeeName}</RNText>
                            <RNText>{data?.designation}</RNText>
                        </View>
                    </TouchableOpacity>
                ))}
            </View>

        </View>
    );
};

export default DRListCard;
