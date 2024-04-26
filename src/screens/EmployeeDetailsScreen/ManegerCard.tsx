import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import RNText from '../../component/RNText';
import RNImage from '../../component/RNImage';
import styles from './styles';
import { navigationStringText } from '../../utils/constants/navigationStringText';

const ManegerCard: React.FC<{
    manegerData: any;
    navigation: any;
    handelSetId: any;
}> = ({ manegerData, navigation, handelSetId }) => {
    return (
        <View style={styles.cardWrapper}>
            {manegerData?.userId ? (
                <RNText style={styles.cardTitle}>Manager</RNText>
            ) : (
                <View style={{ width: '100%' }}>
                    <View
                        style={[
                            styles.titleSkeleton,
                            { padding: 12, width: 160 }
                        ]}
                    />
                </View>
            )}
            {manegerData?.userId ? (
                <TouchableOpacity
                    activeOpacity={0.6}
                    onPress={() => handelSetId(manegerData.userId)}
                    style={{
                        flexDirection: 'row',
                        width: '100%',
                        alignItems: 'center',
                        marginVertical: 6,
                        gap: 20
                    }}
                >
                    <RNImage
                        source={{ uri: manegerData?.imagePath }}
                        style={styles.manegerProfileWrapper}
                    />
                    <View style={{ gap: 4, width:'85%' }}>
                        <RNText style={styles.smallTitle}>
                            {manegerData?.employeeName}
                        </RNText>
                        <RNText style={styles.smallSubTitle}>
                            {manegerData?.designation}
                        </RNText>
                    </View>
                </TouchableOpacity>
            ) : (
                <View
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        marginVertical: 6,
                        gap: 20,
                        width:'100%'
                    }}
                >
                    <View style={styles.manegerProfileWrapper} />
                    <View style={{ gap: 4 }}>
                        <>
                            <View
                                style={[
                                    styles.titleSkeleton,
                                    { padding: 8, width: 120 }
                                ]}
                            ></View>
                            <View
                                style={[
                                    styles.titleSkeleton,
                                    { padding: 6, width: 60 }
                                ]}
                            ></View>
                        </>
                    </View>
                </View>
            )}
        </View>
    );
};

export default ManegerCard;
