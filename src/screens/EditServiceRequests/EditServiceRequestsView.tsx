import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView
} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import styles from './style';
import { SafeAreaView } from 'react-native-safe-area-context';
import RNText from '../../component/RNText';
import { stringText } from '../../utils/constants/stringsText';
import DeparmentData from '../../utils/constants/DepartmentsData.json';
import { ServiceDataTypes } from '.';
import RNButton from '../../component/RNButton';
import ServiceRequetsCommentsCard from './ServiceRequetsCommentsCard';
import { color } from '../../utils/constants/color';
import { ButtonGroup } from '@rneui/themed';
import DatePicker from 'react-native-date-picker';
import AddCommentModel from './AddCommentModel';

const DeparmentDropDownData = DeparmentData.data.map((item, index) => ({
    label: item.dept_name,
    value: item
}));

const requestTypeData = [
    { label: 'Coffee', Value: '1' },
    { label: 'Dustbin Stinks', value: '2' },
    { label: 'Leave Request', value: '3' },
    { label: 'Electric', value: '4' },
    { label: 'Floor Cleaning', value: '5' },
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
];

const priorityData = [
    { label: 'Low', value: '1' },
    { label: 'Normal', value: '2' },
    { label: 'High', value: '3' },
    { label: 'Urgent', value: '4' },
    { label: 'Immediate', value: '5' }
];

const statusData = [
    { label: 'Open', value: '1' },
    { label: 'Close', value: '2' }
];

export type Props = {
    navigation: any;
    serviceData: ServiceDataTypes;
    handelUpdateServiceData: (
        name: string,
        value: string | number | object
    ) => void;
    timeAgo: (date: Date) => string;
    setServiceData: ({}) => void;
};

const EditServiceRequestsView = (props: Props) => {
    const {
        serviceData,
        handelUpdateServiceData,
        setServiceData,
        timeAgo,
        navigation
    } = props;

    const [department, setDepartment] = useState<{ lable: string; value: any }>(
        {
            lable: serviceData.department.dept_name,
            value: serviceData.department
        }
    );
    const [requestType, setRequestType] = useState<{
        value: any;
    }>();
    const [priority, setPriority] = useState<{ lable: string; value: any }>({
        lable: '',
        value: serviceData.priority
    });
    const [currentStatus, setCurrentStatus] = useState<{
        lable: string;
        value: any;
    }>({ lable: '', value: serviceData.priority });
    const [isFocus, setIsFocus] = useState(false);

    const buttons = ['Self', 'DRs'];
    const [selectedIndex, setSelectedIndex] = useState(0);

    const [startDateOpen, setStartDateOpen] = useState<boolean>(false);
    const [endDateOpen, setEndDateOpen] = useState<boolean>(false);
    const [startDate, setStartDate] = useState<Date>(new Date());
    const [endDate, setEndDate] = useState<Date>(new Date());

    const [isAddCommentOpen, setIsAddCommentOpen] = useState<boolean>(false);
    const [comment, setComment] = useState('');

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.parentContainer}>
                    <RNText
                        style={[
                            styles.titleText,
                            {
                                textAlign: 'center',
                                marginVertical:10
                            }
                        ]}
                    >
                        {serviceData?.srId
                            ? serviceData?.srId
                            : 'Create new Service Request'}
                    </RNText>
                    <View style={{gap:4}}>
                        <RNText style={styles.departmentTxt}>
                            {stringText.Department}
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
                            placeholder={stringText.SelectDepartment}
                            value={department}
                            onFocus={() => setIsFocus(true)}
                            onChange={(item) => {
                                setDepartment(item.value);
                                setIsFocus(false);
                            }}
                        />
                    </View>
                    <View style={{gap:4}}>
                        <RNText style={styles.requestTypeText}>
                            {stringText.RequestType}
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
                            placeholder={stringText.SelectType}
                            value={requestType}
                            onFocus={() => setIsFocus(true)}
                            onChange={(item: any) => {
                                setRequestType(item.value);
                                setIsFocus(false);
                            }}
                        />
                    </View>
                    <View style={{gap:4}}>
                        <RNText style={styles.titleText}>
                            {stringText.Title}
                            <RNText style={styles.importantSign}>*</RNText>
                        </RNText>
                        <TextInput
                            style={styles.titleTextInput}
                            placeholder={stringText.EnterTitle}
                            numberOfLines={1}
                            value={serviceData.title}
                            onChangeText={(e) =>
                                setServiceData({
                                    ...serviceData,
                                    title: e
                                })
                            }
                        />
                    </View>
                    {requestType == 3 &&
                    department.dept_name == 'Human Resource' ? (
                        <>
                            <View style={{gap:4}}>
                                <RNText style={styles.descriptionText}>
                                    {stringText.LeaveFor}
                                    <RNText style={styles.importantSign}>
                                        *
                                    </RNText>
                                </RNText>
                                <View>
                                    <ButtonGroup
                                        onPress={(e) => setSelectedIndex(e)}
                                        selectedIndex={selectedIndex}
                                        buttons={buttons}
                                        containerStyle={styles.radioBtn}
                                    />
                                </View>
                            </View>
                            <RNText style={styles.descriptionText}>
                                {stringText.StartDateAndEndDate}
                                <RNText style={styles.importantSign}>*</RNText>
                            </RNText>
                            <View style={styles.datePickerWrapper}>
                                <TouchableOpacity
                                    style={styles.dateCard}
                                    onPress={() => setStartDateOpen(true)}
                                >
                                    <RNText>
                                        {startDate.toLocaleDateString()}
                                    </RNText>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.dateCard}
                                    onPress={() => setEndDateOpen(true)}
                                >
                                    <RNText>
                                        {endDate.toLocaleDateString()}
                                    </RNText>
                                </TouchableOpacity>
                            </View>
                            <DatePicker
                                modal
                                open={startDateOpen}
                                date={startDate}
                                onConfirm={(date) => {
                                    setStartDateOpen(false);
                                    setStartDate(date);
                                }}
                                onCancel={() => {
                                    setStartDateOpen(false);
                                }}
                                mode="date"
                            />
                            <DatePicker
                                modal
                                open={endDateOpen}
                                date={endDate}
                                onConfirm={(date) => {
                                    setStartDateOpen(false);
                                    setEndDate(date);
                                }}
                                onCancel={() => {
                                    setStartDateOpen(false);
                                }}
                                mode="date"
                            />
                        </>
                    ) : null}
                    <View style={{gap:4}}>
                        <RNText style={styles.descriptionText}>
                            {stringText.Description}
                            <RNText style={styles.importantSign}>*</RNText>
                        </RNText>
                        <TextInput
                            style={styles.descriptionTextInput}
                            placeholder={stringText.EnterShortDescription}
                            multiline={true}
                            onChangeText={(e) =>
                                setServiceData({
                                    ...serviceData,
                                    description: e
                                })
                            }
                            value={serviceData.description}
                        />
                    </View>
                    <View style={{gap:4}}>
                        <RNText style={styles.priorityText}>
                            {stringText.Priority}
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
                            value={priority}
                            onChange={(item: any) => {
                                setPriority(item.value);
                                setIsFocus(false);
                            }}
                        />
                    </View>
                    <View style={{gap:4}}>
                        <RNText style={styles.statusText}>
                            {stringText.Status}
                            <RNText style={styles.importantSign}>*</RNText>
                        </RNText>
                        <Dropdown
                            style={[styles.dropDown, { opacity: 0.5 }]}
                            data={statusData}
                            placeholderStyle={{ color: color.BLACK }}
                            itemTextStyle={{ color: color.BLACK }}
                            selectedTextStyle={{ color: color.BLACK }}
                            maxHeight={600}
                            labelField="label"
                            valueField="value"
                            placeholder={stringText.Status}
                            value={
                                currentStatus.lable
                                    ? currentStatus
                                    : { lable: 'Open', value: '1' }
                            }
                            disable={true}
                            onFocus={() => setIsFocus(true)}
                            onBlur={() => setIsFocus(false)}
                            onChange={(item: any) => {
                                setCurrentStatus(item.value);
                            }}
                        />
                    </View>
                </View>
                <View style={styles.buttonContainer}>
                    <RNButton
                        handelOnPress={() =>
                            serviceData.srId
                                ? navigation.goBack()
                                : console.log('Handel Save')
                        }
                        style={styles.createButton}
                    >
                        <RNText style={styles.createText}>
                            {stringText.Save}
                        </RNText>
                    </RNButton>
                </View>
                {serviceData.srId && (
                    <View style={styles.buttonContainer}>
                        <RNButton
                            handelOnPress={() => setIsAddCommentOpen(true)}
                            style={styles.addCommentButton}
                        >
                            <RNText style={styles.addCommentText}>
                                {stringText.AddComment}
                            </RNText>
                        </RNButton>
                    </View>
                )}
                {serviceData.comments.length > 0 && (
                    <View style={styles.commentsWrapper}>
                        <RNText style={styles.commentsTitle}>Comments</RNText>
                        {serviceData.comments.map((comment) => (
                            <ServiceRequetsCommentsCard
                                key={comment.id}
                                commentData={comment}
                                timeAgo={timeAgo}
                            />
                        ))}
                    </View>
                )}
            </ScrollView>
            <AddCommentModel
                navigation={navigation}
                setActionPopupVisibility={setIsAddCommentOpen}
                visible={isAddCommentOpen}
                comment={comment}
                setComment={setComment}
            />
        </SafeAreaView>
    );
};

export default EditServiceRequestsView;
