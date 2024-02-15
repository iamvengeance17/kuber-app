import React, { useState } from 'react';
import { StyleSheet, View, Text,TextInput,TouchableOpacity,ScrollView } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import AntDesign from "react-native-vector-icons/AntDesign"
import styles from './style';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Value, color } from 'react-native-reanimated';
import RNText from '../../component/RNText';
import { stringText } from '../../utils/constants/stringsText';


const deparmentDropDownData = [
    { label: 'Admin', value: '1' },
    { label: 'Google Infrastructure Team', value: '2' },
    { label: 'Google Leads', value: '3' },
    { label: 'HR and Accounts', value: '4' },
    { label: 'Human Resource', value: '5' },
    { label: 'Infrastructure Team', value: '6' },
    { label: 'Learning and Development', value: '7' },
    { label: 'Procurement', value: '8' },
    { label: 'Recruitment', value: '9' },
    { label: 'Resource Management Group', value: '10' },
    { label: 'Ring the Bell', value: '11' },
    { label: 'Senior Technical Lead', value: '12' }
];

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


const EditServiceRequestsView = () => {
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
                        style={styles.departmentdropDown}
                        data={deparmentDropDownData}
                        maxHeight={600}
                        labelField="label"
                        valueField="value"
                        placeholder='Select Department'
                        value={department}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={item => {
                            setDepartment(item.value);
                            setIsFocus(false);
                        }}

                    />
                </View>
                <View>
                    <RNText style={styles.requestTypeText}>{stringText.RequestType}
                    <RNText style={styles.importantSign}>*</RNText>
                    </RNText>
                    <Dropdown
                        style={styles.requestTypeDropDown}
                        data={requestTypeData}
                        maxHeight={600}
                        labelField="label"
                        valueField="value"
                        placeholder='Select Department'
                        value={requestType}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={(item: any) => {
                            setRequestType(item.value);
                            setIsFocus(false);
                        }}
                    />
                </View>
                <View>
                    <RNText style={styles.titleText}>{stringText.Title}
                    <RNText style={styles.importantSign}>*</RNText>
                    </RNText>
                    <TextInput
                    style={styles.titleTextInput}
                    placeholder='Enter title'
                    numberOfLines={1}
                    />
                </View>
                <View>
                    <RNText style={styles.descriptionText}> {stringText.Description}
                        <RNText style={styles.importantSign}>*</RNText>
                    </RNText>
                    <TextInput
                    style={styles.descriptionTextInput}
                    placeholder='enter short escription'
                    multiline={true}/>
                </View>
                <View>
                    <RNText style={styles.priorityText}>{stringText.Priority} 
                        <RNText style={styles.importantSign}>*</RNText>
                    </RNText>
                    <Dropdown
                        style={styles.priorityDropDown}
                        data={priorityData}
                        maxHeight={600}
                        labelField="label"
                        valueField="value"
                        placeholder='Select Priority'
                        value={requestType}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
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
                        style={styles.statusDropDown}
                        data={statusData}
                        maxHeight={600}
                        labelField="label"
                        valueField="value"
                        placeholder='Status'
                        value={requestType}
                        disable={true}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={(item: any) => {
                            setCurrentStatus(item.value);
                            setIsFocus(false);
                        }}
                    />
                </View>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.createButton}><Text style={styles.createText}>CREATE</Text></TouchableOpacity>
                </View>
             </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default EditServiceRequestsView;

