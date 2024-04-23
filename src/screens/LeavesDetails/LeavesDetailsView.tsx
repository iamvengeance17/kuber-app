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
import ErrorHandlerPopup from '../../component/ErrorHandlerPopup';
import Spinner from '../../component/Loader';
import { userLeavesDetailsType } from '.';
export type Props = {
    GoToEditServiceRequests: () => void;
    userLeavesDetails:userLeavesDetailsType;
    fetching: boolean;
    errorHandlerVisibility: boolean;
    errorHandlerMessage: string;
    errorHandlerClicked: (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => void;
};

const LeavesDetailsView = (props: Props) => {
    const {
        GoToEditServiceRequests,
        fetching,
        errorHandlerVisibility,
        errorHandlerMessage,
        errorHandlerClicked,
        userLeavesDetails
    } = props;

    const formatKey = (key: string) => {
        return key
            .replace(/([A-Z])/g, ' $1')
            .replace(/^./, (str) => str.toUpperCase());
    };

    const [isVisible, setIsVisible] = useState<string>('');
    const handelToggal = (year: string) =>
        setIsVisible(isVisible === year ? '' : year);

    return (
        <SafeAreaView style={styles.mainSafeAreaView}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* <RNText style={styles.textHead}>
                    
                </RNText> */}

                {userLeavesDetails && (
                    <View style={{ padding: 10 }}>
                        <DataTable
                            style={[
                                styles.tableWrapper,
                                {
                                    width: '100%',
                                    borderRadius: 6,
                                    marginVertical: 10
                                }
                            ]}
                        >
                            {Object?.entries(userLeavesDetails)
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
                                            <RNText
                                                style={[styles.tableValueText]}
                                            >
                                                {formatKey(key)}
                                            </RNText>
                                        </View>
                                        <View
                                            style={[
                                                styles.tableValueTextWrapper,
                                                {
                                                    paddingRight:5
                                                }
                                            ]}
                                        >
                                            <RNText
                                                style={[styles.tableValueText]}
                                            >
                                                {value}
                                            </RNText>
                                        </View>
                                    </View>
                                ))}
                        </DataTable>
                    </View>
                )}

                {userLeavesDetails?.leaveAccrualList?.map(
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
            <Spinner animating={fetching} />
            <ErrorHandlerPopup
                visible={errorHandlerVisibility}
                errorHandlerMessage={errorHandlerMessage}
                errorHandlerClicked={errorHandlerClicked}
            />
        </SafeAreaView>
    );
};

export default LeavesDetailsView;
