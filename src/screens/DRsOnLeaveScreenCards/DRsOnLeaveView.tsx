import React, { useState, SetStateAction, Dispatch } from 'react';
import {
    Text,
    View,
    ScrollView,
    SafeAreaView,
    TextInput,
    TouchableOpacity
} from 'react-native';
import RNText from '../../component/RNText';
import { Dropdown } from 'react-native-element-dropdown';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from './style';
import { color } from '../../utils/constants/color';
import { DataTable } from 'react-native-paper';
import Entypo from 'react-native-vector-icons/Entypo';
import { stringText } from '../../utils/constants/stringsText';
import ActionStatusPopUpView from '../ActionStatusPopUp/ActionStatusPopUpView';
import DRsOnLeavesCard from './DRsOnLeavesCard';
import SearchBar from '../../component/SearchBar';

const statusDropDownData = [
    { label: 'Pending', value: '1' },
    { label: 'Accepted', value: '2' },
    { label: 'Rejected', value: '3' }
];

// const items = [
//     {
//         "id": 12783,
//         "id_employee": "510",
//         "id_leave_type": 246,
//         "leave_start_date": "2023-10-06T00:00:00.000Z",
//         "leave_end_date": "2023-10-07T00:00:00.000Z",
//         "desc": "test",
//         "service_request_id": 766,
//         "status": 0,
//         "name": "Deepak Kumar"
//     },
//     {
//         "id": 12781,
//         "id_employee": "676",
//         "id_leave_type": 246,
//         "leave_start_date": "2023-10-04T00:00:00.000Z",
//         "leave_end_date": "2023-10-05T00:00:00.000Z",
//         "desc": "Test leave request",
//         "service_request_id": 762,
//         "status": 1,
//         "name": "Jhon "
//     },
//     {
//         "id": 12767,
//         "id_employee": "676",
//         "id_leave_type": 246,
//         "leave_start_date": "2023-10-04T00:00:00.000Z",
//         "leave_end_date": "2023-10-05T00:00:00.000Z",
//         "desc": "Test leave request",
//         "service_request_id": 762,
//         "status": 2,
//         "name": "Sayali Kuchekar "
//     }
// ]


export type Props = {
    navigation: any;
    setStatus: Dispatch<SetStateAction<string>>;
    status: string;
    setMonth: (label:'',value:any)=>void;
    setActionPopupVisibility: Dispatch<SetStateAction<boolean>>;
    monthDropDownData: [];
    actionButtonClicked: (isVisible: boolean) => void;
    isVisible: boolean;
    month:{label:'',value:any};
    searchText: string;
    setSearchText: (searchText: string) => void;
    leavdata: any;
};

const DrsOnLeaveView = (props: Props) => {
    const {
        navigation,
        isVisible,
        status,
        setStatus,
        leavdata,
        monthDropDownData,
        setMonth,
        month,
        actionButtonClicked,
        setActionPopupVisibility,
        setSearchText,
        searchText
    } = props;


    return (
        <SafeAreaView>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.parentContainer}>
                    <View style={{ gap: 16, paddingHorizontal: 16 }}>
                        <RNText style={styles.headerText}>
                            {stringText.DRsOnLeaveInSelectedMonth}
                        </RNText>
                        <SearchBar
                            handelOnChange={(e) => setSearchText(e)}
                            value={searchText}
                        ></SearchBar>
                    </View>
                    <View style={styles.dropDownContainer}>
                        <Dropdown
                            style={styles.dropdown}
                            data={statusDropDownData}
                            maxHeight={600}
                            placeholderStyle={{ color: color.BLACK }}
                            itemTextStyle={{ color: color.BLACK }}
                            selectedTextStyle={{ color: color.BLACK }}
                            labelField="label"
                            valueField="value"
                            placeholder={stringText.SelectStatus}
                            value={status}
                            onChange={(item) => {
                                setStatus(item.value);
                            }}
                        />
                            <Dropdown
                                style={styles.dropdown}
                                data={monthDropDownData}
                                maxHeight={600}
                                placeholderStyle={{ color: color.BLACK }}
                                itemTextStyle={{ color: color.BLACK }}
                                selectedTextStyle={{ color: color.BLACK }}
                                labelField="label"
                                valueField="value"
                                placeholder={stringText.SelectMonth}
                                value={month}
                                onChange={(item) => {
                                    setMonth({label:item.label,value:item.value});
                                }}
                            />
                    </View>
                    <ScrollView showsHorizontalScrollIndicator={false}>
                        {leavdata?.data?.map((item: any) => (
                            <DRsOnLeavesCard
                                navigation={navigation}
                                actionButtonClicked={actionButtonClicked}
                                isVisible={isVisible}
                                month={month}
                                setActionPopupVisibility={
                                    setActionPopupVisibility
                                }
                                setMonth={setMonth}
                                setStatus={setStatus}
                                status={status}
                                data={item}
                            />
                        ))}
                    </ScrollView>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default DrsOnLeaveView;
