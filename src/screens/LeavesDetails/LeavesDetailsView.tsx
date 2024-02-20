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

    const LeavedDetailsTable: React.FC<{
        LeavedDetails: [];
        title: string;
        total: number;
    }> = ({ LeavedDetails, title, total }) => {
        const truncateText = (text: string, maxLength = 20) => {
            if (text.length <= maxLength) {
                return text;
            }
            return text.substring(0, maxLength) + '...';
        };
        return (
            <View style={styles.tableWrapper}>
                <RNText
                    style={[
                        styles.tableTopTitleText,
                        {
                            fontWeight: '700',
                            marginVertical: 10,
                            textAlign: 'center'
                        }
                    ]}
                >
                    {title + ' (' + total + ')'}
                </RNText>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ flexGrow: 1 }}
                >
                    <View >
                        <View>
                            <View style={styles.tableTitleWrapper}>
                                <RNText style={[styles.tableTitleText]}>
                                    Leave Type
                                </RNText>
                                <RNText style={[styles.tableTitleText]}>
                                    Leave Start Date
                                </RNText>
                                <RNText style={[styles.tableTitleText]}>
                                    Leave End Date
                                </RNText>
                                <RNText style={[styles.tableTitleText]}>
                                    Count
                                </RNText>
                                <RNText style={[styles.tableTitleText]}>
                                    Desc
                                </RNText>
                            </View>
                            {LeavedDetails.map((leavedData, index) => (
                                <DataTable
                                    key={index}
                                    style={{ width: '100%' }}
                                >
                                    <View style={styles.tableValuesWrapper}>
                                        {Object.entries(leavedData)
                                            .slice(0, 5)
                                            .map(([key, value]) => (
                                                <View
                                                    key={key}
                                                    style={
                                                        styles.tableValueTextWrapper
                                                    }
                                                >
                                                    <RNText
                                                        style={[
                                                            styles.tableValueText
                                                        ]}
                                                    >
                                                        {key.includes('Date')
                                                            ? new Date(
                                                                  value
                                                              ).toLocaleDateString(
                                                                  'en-GB'
                                                              )
                                                            : index > 2
                                                            ? value.toString()
                                                            : truncateText(
                                                                  value.toString()
                                                              )}
                                                    </RNText>
                                                </View>
                                            ))}
                                    </View>
                                </DataTable>
                            ))}
                        </View>
                    </View>
                </ScrollView>
            </View>
        );
    };

    const YearlyLeavedDetails: React.FC<{
        leaveAccrualListData: {
            totalLeaveCount: number;
            financialYear: string;
            deductibleLeavesAvailed: [];
            nonDeductibleLeavesAvailed: [];
            allocatedLeaves: [];
            totalDeductibleLeaves: number;
            totalNonDeductibleLeavesAvailed: number;
        };
        handelToggal: (year:string) => void;
        isVisible: string;
    }> = ({ leaveAccrualListData, handelToggal, isVisible }) => {
        return (
            <View style={{ marginVertical: 10 }}>
                <TouchableOpacity
                    activeOpacity={0.5}
                    onPress={() => handelToggal(leaveAccrualListData.financialYear.toString())}
                    style={[
                        styles.tableTopTitleTextWrapper,
                        {
                            backgroundColor: isVisible == leaveAccrualListData.financialYear
                                ? color.WHITE
                                : color.WHITE,
                            borderRadius: isVisible == leaveAccrualListData.financialYear ? 0 : 6,
                            borderTopEndRadius: 6,
                            elevation: 2
                        }
                    ]}
                >
                    <RNText style={styles.tableTopTitleText}>
                        Leaves Details for the Financial Year{' '}
                        {leaveAccrualListData.financialYear}
                    </RNText>
                    <Ionicons
                        name={isVisible == leaveAccrualListData.financialYear ? 'chevron-up' : 'chevron-down'}
                        size={20}
                        color={color.BLACK}
                    />
                </TouchableOpacity>
                {isVisible == leaveAccrualListData.financialYear && (
                    <LeavedDetailsTable
                        LeavedDetails={leaveAccrualListData.allocatedLeaves}
                        title="Allocated Leaves"
                        total={leaveAccrualListData.totalDeductibleLeaves}
                    />
                )}
                {isVisible == leaveAccrualListData.financialYear && (
                    <LeavedDetailsTable
                        LeavedDetails={
                            leaveAccrualListData.deductibleLeavesAvailed
                        }
                        title="Deductible Leaves Availed"
                        total={leaveAccrualListData.totalDeductibleLeaves}
                    />
                )}
                {isVisible == leaveAccrualListData.financialYear && (
                    <LeavedDetailsTable
                        LeavedDetails={
                            leaveAccrualListData.nonDeductibleLeavesAvailed
                        }
                        title="Non Deductible Leaves Availed"
                        total={leaveAccrualListData.totalDeductibleLeaves}
                    />
                )}
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.mainSafeAreaView}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <RNText style={styles.textHead}>
                    {stringText.LeaveAccrualReport}
                </RNText>

                <View
                    style={[
                        styles.tableWrapper,
                        { borderRadius: 6, marginVertical: 10 }
                    ]}
                >
                    <DataTable style={{ width: '100%' }}>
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
