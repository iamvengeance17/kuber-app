import React, { useState, SetStateAction, Dispatch } from "react";
import { Text, View, ScrollView, SafeAreaView, TextInput, TouchableOpacity } from "react-native";
import RNText from "../../component/RNText";
import { Dropdown } from "react-native-element-dropdown";
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from "./style"
import { color } from "../../utils/constants/color";
import { DataTable } from 'react-native-paper';
import Entypo from "react-native-vector-icons/Entypo"
import { stringText } from "../../utils/constants/stringsText";
import ActionStatusPopUpView from "../ActionStatusPopUp/ActionStatusPopUpView";



const statusDropDownData = [
    { label: 'Pending', value: '1' },
    { label: 'Accepted', value: '2' },
    { label: 'Rejected', value: '3' }
]

const monthDropDownData = [
    { label: 'January 2024', value: '1' },
    { label: 'February 2024', value: '2' },
    { label: 'March 2024', value: '3' },
    { label: 'April 2024', value: '4' },
    { label: 'May 2024', value: '5' },
    { label: 'June 2024', value: '6' },
    { label: 'July 2024', value: '7' },
    { label: 'August 2024', value: '8' },
    { label: 'September 2024', value: '9' },
    { label: 'Octuber 2024', value: '10' },
    { label: 'Novmber 2024', value: '11' },
    { label: 'December 2024', value: '12' },

]

const items = [
    {
        "id": 12783,
        "id_employee": "510",
        "id_leave_type": 246,
        "leave_start_date": "2023-10-06T00:00:00.000Z",
        "leave_end_date": "2023-10-07T00:00:00.000Z",
        "desc": "test",
        "service_request_id": 766,
        "status": 0,
        "name": "Deepak Kumar"
    },
    {
        "id": 12781,
        "id_employee": "676",
        "id_leave_type": 246,
        "leave_start_date": "2023-10-04T00:00:00.000Z",
        "leave_end_date": "2023-10-05T00:00:00.000Z",
        "desc": "Test leave request",
        "service_request_id": 762,
        "status": 1,
        "name": "Jhon "
    },
    {
        "id": 12767,
        "id_employee": "676",
        "id_leave_type": 246,
        "leave_start_date": "2023-10-04T00:00:00.000Z",
        "leave_end_date": "2023-10-05T00:00:00.000Z",
        "desc": "Test leave request",
        "service_request_id": 762,
        "status": 2,
        "name": "Sayali Kuchekar "
    }
]

export type Props = {
    navigation: any;
    setStatus: Dispatch<SetStateAction<string>>;
    status: string;
    setMonth: Dispatch<SetStateAction<string>>;
    setActionPopupVisibility: Dispatch<SetStateAction<boolean>>;
    month: string;
    actionButtonClicked: (isVisible: boolean) => void;
    isVisible: boolean;
};


const DrsOnLeaveView = (props: Props) => {

    const { navigation, isVisible, status, setStatus, month, setMonth, actionButtonClicked, setActionPopupVisibility } = props;
    const [popupVisibility, setPopupVisibility] = useState<boolean>(false);
    const [empName, setEmpName] = useState<string>("")

    const TableRow: React.FC<{ title: string }> = ({ title }) => {
        return (
            <DataTable.Title style={styles.tableTitleWrapper}>
                <RNText style={styles.tableTitleText}>{title}</RNText>
            </DataTable.Title>
        );
    };

    const TableValueRow: React.FC<{ title?: string, iconName?: string,status?:number,isCross?:boolean }> = ({ title, iconName,status,isCross }) => {
        return (
            <DataTable.Cell style={styles.tableValueTextWrapper}>
                {
                    iconName !== "" ?
                        <Entypo name={iconName} style={[styles.tableValueText,{color:isCross ? color.DARK_RED:status==0?color.BLACK : status == 1 ? color.DARK_GREEN:color.DARK_RED}]} />
                        :
                        <RNText style={styles.tableValueText}>{title}</RNText>
                }
                <RNText style={styles.tableValueText}>{title}</RNText>
            </DataTable.Cell>
        );
    };


    return (
        <SafeAreaView>
            <ScrollView>
                <View style={styles.parentContainer}>
                    <View>
                        <RNText style={styles.headerText}>
                            {stringText.DRsOnLeaveInSelectedMonth}
                        </RNText>
                    </View>
                    <View style={styles.searchService}>
                        <Ionicons name="search" color={color.DARK_BLUE} size={24} />
                        <TextInput
                            placeholder={stringText.Search}
                            placeholderTextColor={color.ACCENT_BLUE}
                        />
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
                            onChange={item => {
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
                            onChange={item => {
                                setMonth(item.value);
                            }}
                        />
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        <DataTable >
                            <DataTable.Header style={{ backgroundColor: color.ACCENT_BLUE }}>
                                <TableRow title={stringText.EmployeeID} />
                                <TableRow title={stringText.EmployeeName} />
                                <TableRow title={stringText.LeaveStartDate} />
                                <TableRow title={stringText.LeaveEndDate} />
                                <TableRow title={stringText.Description} />
                                <TableRow title={stringText.Status} />
                                <TableRow title={stringText.Action} />
                            </DataTable.Header>
                            <ScrollView>
                                {items.map((item) => (
                                    <DataTable.Row key={item.id}>
                                        <TableValueRow title={item.id_employee} />
                                        <TableValueRow title={item.name} />
                                        <TableValueRow title={item.leave_start_date} />
                                        <TableValueRow title={item.leave_end_date} />
                                        <TableValueRow title={item.desc} />
                                        <TouchableOpacity>
                                            <TableValueRow status={item.status} iconName={item.status.toString() == '0' ? "icloud" : item.status.toString() == '1' ? "check" : "cross"} />
                                        </TouchableOpacity>
                                        <TouchableOpacity onPress={() => (setPopupVisibility(!popupVisibility), setEmpName(item.name))}>
                                            <TableValueRow isCross={true} status={item.status} iconName={"cross"} />
                                        </TouchableOpacity>

                                    </DataTable.Row>
                                ))}
                            </ScrollView>
                        </DataTable>
                    </ScrollView>
                </View>
                <ActionStatusPopUpView setActionPopupVisibility={setPopupVisibility} visible={popupVisibility} navigation={navigation} employeeName={empName} />
            </ScrollView>
        </SafeAreaView>
    )
};

export default DrsOnLeaveView;