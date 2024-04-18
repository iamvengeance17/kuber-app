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
    userLeavesDetails: userLeavesDetailsType;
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
                            <View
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
                                        Employee Id:
                                    </RNText>
                                </View>
                                <View
                                    style={[
                                        styles.tableValueTextWrapper,
                                        {
                                            paddingRight: 5
                                        }
                                    ]}
                                >
                                    <RNText
                                        style={[styles.tableValueText]}
                                    >
                                        {userLeavesDetails?.employeeId}
                                    </RNText>
                                </View>
                            </View>
                            <View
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
                                        Employee Name:
                                    </RNText>
                                </View>
                                <View
                                    style={[
                                        styles.tableValueTextWrapper,
                                        {
                                            paddingRight: 5
                                        }
                                    ]}
                                >
                                    <RNText
                                        style={[styles.tableValueText]}
                                    >
                                        {userLeavesDetails?.employeeName}
                                    </RNText>
                                </View>
                            </View>
                            <View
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
                                        Designation:
                                    </RNText>
                                </View>
                                <View
                                    style={[
                                        styles.tableValueTextWrapper,
                                        {
                                            paddingRight: 5
                                        }
                                    ]}
                                >
                                    <RNText
                                        style={[styles.tableValueText]}
                                    >
                                        {userLeavesDetails?.designation}
                                    </RNText>
                                </View>
                            </View>
                            <View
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
                                        Accrual Type:
                                    </RNText>
                                </View>
                                <View
                                    style={[
                                        styles.tableValueTextWrapper,
                                        {
                                            paddingRight: 5
                                        }
                                    ]}
                                >
                                    <RNText
                                        style={[styles.tableValueText]}
                                    >
                                        {userLeavesDetails?.accrualType}
                                    </RNText>
                                </View>
                            </View>
                            <View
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
                                        Total Leaves Allocated:
                                    </RNText>
                                </View>
                                <View
                                    style={[
                                        styles.tableValueTextWrapper,
                                        {
                                            paddingRight: 5
                                        }
                                    ]}
                                >
                                    <RNText
                                        style={[styles.tableValueText]}
                                    >
                                        {userLeavesDetails?.totalLeaves}
                                    </RNText>
                                </View>
                            </View>
                            <View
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
                                        Leaves Availed:
                                    </RNText>
                                </View>
                                <View
                                    style={[
                                        styles.tableValueTextWrapper,
                                        {
                                            paddingRight: 5
                                        }
                                    ]}
                                >
                                    <RNText
                                        style={[styles.tableValueText]}
                                    >
                                        {userLeavesDetails?.availedLeaves}
                                    </RNText>
                                </View>
                            </View>
                            <View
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
                                        Leave Balance:
                                    </RNText>
                                </View>
                                <View
                                    style={[
                                        styles.tableValueTextWrapper,
                                        {
                                            paddingRight: 5
                                        }
                                    ]}
                                >
                                    <RNText
                                        style={[styles.tableValueText]}
                                    >
                                        {userLeavesDetails?.balanceLeaves}
                                    </RNText>
                                </View>
                            </View>
                            <View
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
                                        Leaves Allocated in previous FY:
                                    </RNText>
                                </View>
                                <View
                                    style={[
                                        styles.tableValueTextWrapper,
                                        {
                                            paddingRight: 5
                                        }
                                    ]}
                                >
                                    <RNText
                                        style={[styles.tableValueText]}
                                    >
                                        {userLeavesDetails?.prevYearTotalLeaves}
                                    </RNText>
                                </View>
                            </View>
                            <View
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
                                        Previous FY Leave encashment:
                                    </RNText>
                                </View>
                                <View
                                    style={[
                                        styles.tableValueTextWrapper,
                                        {
                                            paddingRight: 5
                                        }
                                    ]}
                                >
                                    <RNText
                                        style={[styles.tableValueText]}
                                    >
                                        {userLeavesDetails?.encashedLeaves}
                                    </RNText>
                                </View>
                            </View>
                            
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
