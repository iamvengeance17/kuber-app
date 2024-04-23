import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import styles from './styles';
import RNText from '../../component/RNText';
import { DataTable } from 'react-native-paper';

const LeavedDetailsTable: React.FC<{
    LeavedDetails: [];
    title: string;
    total: number;
    totalTitle: string;
}> = ({ LeavedDetails, title, total, totalTitle }) => {
    const [isFullDescriptionShown, setIsFullDescriptionShown] =
        useState<string>('');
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
                        marginBottom: 10,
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
                <View>
                    <View>
                        <View style={styles.tableTitleWrapper}>
                            <RNText style={[styles.tableTitleText]}>
                                Leave Type
                            </RNText>
                            <RNText style={[styles.tableTitleText,{textAlign:'center'}]}>
                                Leave Start Date
                            </RNText>
                            <RNText style={[styles.tableTitleText,{textAlign:'center'}]}>
                                Leave End Date
                            </RNText>
                            <RNText style={[styles.tableTitleText,{textAlign:'center'}]}>
                                Count
                            </RNText>
                            <RNText style={[styles.tableTitleText]}>
                                Description
                            </RNText>
                        </View>
                        {LeavedDetails.map((leavedData, index) => (
                            <DataTable key={index} style={{ width: '100%' }}>
                                <View style={styles.tableValuesWrapper}>
                                    {Object.entries(leavedData)
                                        .slice(0, 5)
                                        .map(([key, value]) => (
                                            <TouchableOpacity
                                                activeOpacity={
                                                    key.includes('desc')
                                                        ? 0.6
                                                        : 1
                                                }
                                                onPress={() =>
                                                    key.includes('desc')
                                                        ? setIsFullDescriptionShown(
                                                              isFullDescriptionShown ==
                                                                  value.toString()
                                                                  ? ''
                                                                  : value.toString()
                                                          )
                                                        : null
                                                }
                                                key={key}
                                                style={[
                                                    styles.tableValueTextWrapper,
                                                    
                                                ]}
                                            >
                                                <RNText
                                                    style={[
                                                        styles.tableValueText,
                                                        {
                                                            textAlign:
                                                                key.includes('Date') || key.includes("count")
                                                                    ? 'center'
                                                                    : 'left'
                                                        }
                                                    ]}
                                                >
                                                    {key.includes('Date')
                                                        ? new Date(
                                                              value
                                                          ).toLocaleDateString(
                                                              'en-GB'
                                                          )
                                                        : key.includes(
                                                              'desc'
                                                          ) &&
                                                          isFullDescriptionShown ==
                                                              value.toString()
                                                        ? value.toString()
                                                        : truncateText(
                                                              value.toString()
                                                          )}
                                                </RNText>
                                            </TouchableOpacity>
                                        ))}
                                </View>
                            </DataTable>
                        ))}
                        <View style={[{paddingVertical:8}, styles.tableValuesWrapper]}>
                            <RNText style={styles.tableTotalTitleText}>
                               {totalTitle}
                            </RNText>
                            <RNText style={styles.tableTotalCountText}>
                                {total}
                            </RNText>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

export default LeavedDetailsTable;
