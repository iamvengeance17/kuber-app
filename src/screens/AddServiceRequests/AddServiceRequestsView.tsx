import React, { useState } from 'react';
import {  View, Text,TextInput,TouchableOpacity,ScrollView } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import styles from './style';
import { SafeAreaView } from 'react-native-safe-area-context';
import RNText from '../../component/RNText';
import { stringText } from '../../utils/constants/stringsText';
import DeparmentData from "../../utils/constants/DepartmentsData.json"
import { color } from '../../utils/constants/color';

const DeparmentDropDownData = DeparmentData.data.map((item, index) => ({
    label: item.dept_name,
    value: item.id
}));

const requestTypeData = [
    { label: 'Coffee', Value: '1' },
    { label: 'Dustbin Stinks', value: '2' },
    { label: 'Electric', value: '3' },
    { label: 'Floor Cleaning', value: '4' },
    { label: 'Food issue', value: '5' },
    { label: 'Furniture', value: '6' },
    { label: 'Leakage', value: '7' },
    { label: 'No Drinking Water', value: '8' },
    { label: 'No Water in Washroom', value: '9' },
    { label: 'Other', value: '10' },
    { label: 'Request For Cab', value: '11' },
    { label: 'Stationary and other requirements', value: '12' },
    { label: 'Tasks For Management', value: '13' },
    { label: 'Washroom Stinks', value: '14' },
    { label: 'Water Bottle', value: '15' }
]

const priorityData = [
    { label: 'Low', value: '1' },
    { label: 'Normal', value: '2' },
    { label: 'High', value: '3' },
    { label: 'Urgent', value: '4' },
    { label: 'Immediate', value: '5' },
]

const statusData = [
    { label: 'Open', value: '1' },
    { label: 'Close', value: '2' }
]


export type Props = {
};

const AddServiceRequestsView = (props: Props) => {
    const [department, setDepartment] = useState<string>('');
    const [requestType, setRequestType] = useState<string>('');
    const [priority, setPriority] = useState<string>('');
    const [currentStatus, setCurrentStatus] = useState<string>('');



    const [isFocus, setIsFocus] = useState(false);

    return (
        <SafeAreaView>
            <ScrollView contentContainerStyle={{flexGrow:1}}>
            <View style={styles.parentContainer}>
                <View>
                    <RNText style={styles.departmentTxt}>{stringText.Department} 
                    <RNText style={styles.importantSign}>*</RNText>
                    </RNText>
                    <Dropdown
                        style={styles.dropDown}
                        data={DeparmentDropDownData}
                        placeholderStyle={{ color: color.BLACK }}
                        itemTextStyle={{ color: color.BLACK }}
                        selectedTextStyle={{ color: color.BLACK }}
                        maxHeight={600}
                        labelField="label"
                        valueField="value"
                        placeholder={stringText.Department}
                        value={department}
                        onChange={(item:any) => {
                            setDepartment(item.value.toString());
                        }}

                    />
                </View>
                <View>
                    <RNText style={styles.requestTypeText}>{stringText.RequestType}
                    <RNText style={styles.importantSign}>*</RNText>
                    </RNText>
                    <Dropdown
                        style={styles.dropDown}
                        data={requestTypeData}
                        placeholderStyle={{ color: color.BLACK }}
                        itemTextStyle={{ color: color.BLACK }}
                        selectedTextStyle={{ color: color.BLACK }}
                        maxHeight={600}
                        labelField="label"
                        valueField="value"
                        placeholder={stringText.SelectDepartment}
                        value={requestType}
                        onChange={(item: any) => {
                            setRequestType(item.value);
                        }}
                    />
                </View>
                <View>
                    <RNText style={styles.titleText}>{stringText.Title}
                    <RNText style={styles.importantSign}>*</RNText>
                    </RNText>
                    <TextInput
                    style={styles.titleTextInput}
                    placeholder={stringText.EnterTitle}
                    numberOfLines={1}
                    />
                </View>
                <View>
                    <RNText style={styles.descriptionText}> {stringText.Description}
                        <RNText style={styles.importantSign}>*</RNText>
                    </RNText>
                    <TextInput
                    style={styles.descriptionTextInput}
                    placeholder={stringText.EnterShortDescription}
                    multiline={true}/>
                </View>
                <View>
                    <RNText style={styles.priorityText}>{stringText.Priority} 
                        <RNText style={styles.importantSign}>*</RNText>
                    </RNText>
                    <Dropdown
                        style={styles.dropDown}
                        data={priorityData}
                        placeholderStyle={{ color: color.BLACK }}
                        itemTextStyle={{ color: color.BLACK }}
                        selectedTextStyle={{ color: color.BLACK }}
                        maxHeight={600}
                        labelField="label"
                        valueField="value"
                        placeholder={stringText.Priority}
                        value={requestType}
                        onChange={(item: any) => {
                            setPriority(item.value);
                            setIsFocus(false);
                        }}
                    />
                </View>
                <View>
                    <RNText style={styles.statusText}>{stringText.Status} 
                        <RNText style={styles.importantSign}>*</RNText>
                    </RNText>
                    <Dropdown
                        style={styles.dropDown}
                        data={statusData}
                        placeholderStyle={{ color: color.BLACK }}
                        itemTextStyle={{ color: color.BLACK }}
                        selectedTextStyle={{ color: color.BLACK }}
                        maxHeight={600}
                        labelField="label"
                        valueField="value"
                        placeholder={stringText.Status}
                        value={requestType}
                        disable={true}
                        onChange={(item: any) => {
                            setCurrentStatus(item.value);
                        }}
                    />
                </View>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.createButton}><RNText style={styles.createText}>{stringText.Create}</RNText></TouchableOpacity>
                </View>
             </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default AddServiceRequestsView;

