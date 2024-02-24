import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View, TouchableOpacity } from 'react-native';
import { DataTable } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { FlatList } from 'react-native-gesture-handler';
import styles from './styles';
import { color } from '../../utils/constants/color';
import { stringText } from '../../utils/constants/stringsText';
import RNText from '../../component/RNText';
import LeavesData from '../../utils/constants/LeavedTestData.json';
import YearlyLeavedDetails from './YearlyLeavedDetails';

export type Props = {
    GoToEditServiceRequests: () => void;
};

const LeavesDetailsView = (props: Props) => {
    const { GoToEditServiceRequests } = props;

    const formatKey = (key: string) => {
        return key
            .replace(/([A-Z])/g, ' $1')
            .replace(/^./, (str) => str.toUpperCase());
    };

    const [isVisible, setIsVisible] = useState<string>('');
    const handelToggal = (year:string) => setIsVisible(isVisible ===  year  ?  "" :year);



    return (
        <SafeAreaView style={styles.mainSafeAreaView}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* <RNText style={styles.textHead}>
                    
                </RNText> */}

                <View
                    style={{padding:10}}
                >
                    <DataTable style={[styles.tableWrapper,{ width: '100%', borderRadius: 6, marginVertical: 10  }]}>
                        {Object.entries(LeavesData.data)
                            .slice(0, 11)
                            .map(([key, value]) => (
                                <View
                                    key={key}
                                    style={styles.tableValuesWrapper}
                                >
                                    <View
                                        style={[
                                            styles.tableValueTextWrapper,
                                            {
                                                width: '50%'
                                            }
                                        ]}
                                    >
                                        <RNText style={[styles.tableValueText]}>
                                            {formatKey(key)}
                                        </RNText>
                                    </View>
                                    <View
                                        style={[styles.tableValueTextWrapper]}
                                    >
                                        <RNText style={[styles.tableValueText]}>
                                            {value}
                                        </RNText>
                                    </View>
                                </View>
                            ))}
                    </DataTable>
                </View>

                {LeavesData.data.leaveAccrualList?.map(
                    (leaveAccrualListData, index) => (
                        <YearlyLeavedDetails
                            key={index}
                            handelToggal={handelToggal}
                            isVisible={isVisible}
                            leaveAccrualListData={leaveAccrualListData}
                        />
                    )
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

export default LeavesDetailsView;
