import React, { useEffect, useState } from 'react';
import RNFS from 'react-native-fs';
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
import Spinner from '../../component/Loader';
import RNText from '../../component/RNText';
import { stringText } from '../../utils/constants/stringsText';
import { RadioButton } from 'react-native-paper';
import {
    ServiceDataTypes,
    currentStatusType,
    departmentDropDownType,
    departmentType,
    priorityType,
    requestDropDownType,
    requestType
} from '.';
import RNButton from '../../component/RNButton';
import ServiceRequetsCommentsCard from './ServiceRequetsCommentsCard';
import { color } from '../../utils/constants/color';
import { ButtonGroup } from '@rneui/themed';
import DatePicker from 'react-native-date-picker';
import AddCommentModel from './AddCommentModel';
import RNImage from '../../component/RNImage';
import moment from 'moment';
import ErrorHandlerPopup from '../../component/ErrorHandlerPopup';
import { useDispatch, useSelector } from 'react-redux';
import getDRsList, {
    dRSEmployeeData,
    fetchDRSEmployeeData
} from '../../services/slice/getDRsList';
import RNActivityIndicator from '../../component/Loader';
import DocumentPicker from 'react-native-document-picker'
import RNTextInput from '../../component/RNTextInput';
import RNFetchBlob from 'rn-fetch-blob';
import { decode } from 'base-64';
import { IsAny } from '@reduxjs/toolkit/dist/tsHelpers';
import { Buffer } from 'buffer';

export type Props = {
    isFormValid: () => void;
    navigation: any;
    serviceData: ServiceDataTypes;
    departmentData: departmentType[];
    errorHandlerMessage: string;
    errorHandlerVisibility: boolean;
    errorHandlerClicked: () => void;
    requestTypeData: requestType[];
    handelUpdateServiceData: (
        name: string,
        value: string | number | object
    ) => void;
    timeAgo: (date: Date) => string;
    setServiceData: (value: ServiceDataTypes) => void;
    DeparmentDropDownData: departmentDropDownType[];
    getDepartmentById: (departmentId: string | number) => void;
    department: departmentDropDownType;
    setDepartment: (value: departmentDropDownType) => void;
    requestType: requestDropDownType;
    setRequestType: (value: requestDropDownType) => void;
    requestTypeDataFromDB: requestDropDownType[];
    priority: priorityType;
    priorityData: priorityType[];
    setPriority: (value: priorityType) => void;
    currentStatus: currentStatusType;
    setCurrentStatus: (value: currentStatusType) => void;
    buttons: string[];
    selectedIndex: number;
    setSelectedIndex: (value: number) => void;
    startDateOpen: boolean;
    errors: { [key: string]: string };
    setStartDateOpen: (value: boolean) => void;
    endDateOpen: boolean;
    setEndDateOpen: (value: boolean) => void;
    startDate: Date;
    setStartDate: (value: Date) => void;
    endDate: Date;
    setEndDate: (value: Date) => void;
    statusData: currentStatusType[];
    isAddCommentOpen: boolean;
    setIsAddCommentOpen: (value: boolean) => void;
    comment: string;
    setComment: (value: string) => void;
    serviceDataInput: any;
    setServiceDataInput: (data: any) => void;
    handelSave: (data: any) => void;
    handelPostComment: () => void;
    fetching: boolean;
    setError: ([]) => void;
};

const EditServiceRequestsView = (props: Props) => {
    const {
        serviceData,
        navigation,
        departmentData,
        DeparmentDropDownData,
        requestTypeData,
        errorHandlerClicked,
        errorHandlerMessage,
        errorHandlerVisibility,
        getDepartmentById,
        errors,
        handelUpdateServiceData,
        setDepartment,
        setRequestType,
        requestTypeDataFromDB,
        setServiceData,
        timeAgo,
        department,
        requestType,
        priority,
        priorityData,
        setPriority,
        buttons,
        selectedIndex,
        currentStatus,
        setCurrentStatus,
        setSelectedIndex,
        startDateOpen,
        setStartDateOpen,
        endDateOpen,
        setEndDateOpen,
        startDate,
        setStartDate,
        endDate,
        setEndDate,
        statusData,
        isAddCommentOpen,
        setIsAddCommentOpen,
        comment,
        setComment,
        serviceDataInput,
        setServiceDataInput,
        handelSave,
        handelPostComment,
        fetching,
        setError
    } = props;

    const [selectedFile, setSelectedFile] = useState<any>(null);
    // const [selectedCv, setSelectedCv] = useState<any>(null)

    const selectDoc = async () => {
        try {
            const doc = await DocumentPicker.pick({
                type: [DocumentPicker.types.images, DocumentPicker.types.pdf,DocumentPicker.types.doc,DocumentPicker.types.docx]
            })
            console.log(doc[0]);
            // const fileName = doc[0].name;
            if (doc) {
                // doc[0].fileName=doc[0].name;
                let binaryContent;
                // RNFS.readFile(doc[0].uri, 'base64')
                //     .then((base64Content: any) => {
                //         // Decode the base64 content into binary
                //         console.log("binary data : - ", base64Content);
                //         binaryContent = handleDocument(base64Content);
                //         console.log("binary data : - ", binaryContent)
                //     })

                // const hexContent = handleDocument(binaryContent)
                // console.log("hex content:- ", hexContent);

                // const modifiedDoc =
                // {
                //     fieldname: 'file',
                //     originalname: doc[0].name,
                //     mimeType: doc[0].type,
                //     // buffer:resourceType === 'image'
                //     // ? RNFetchBlob.wrap(doc.path.replace('file://', ''))
                //     // : RNFetchBlob.wrap(file.fileCopyUri.replace('file://', ''),
                //     buffer: hexContent,
                //     size: doc[0].size
                // }

                const modifiedDoc = {
                    uri: doc[0].uri,
                    type: doc[0].type,
                    name: doc[0].name
                }

                // console.log("modified data : - ", modifiedDoc);
                setSelectedFile(modifiedDoc);
                serviceData?.id
                    ? setServiceData({
                        ...serviceData,
                        file: modifiedDoc,
                        file_paths: doc[0].name

                    })
                    : setServiceDataInput({
                        ...serviceDataInput,
                        file: modifiedDoc,
                        file_paths: doc[0].name
                    });
            }
        } catch (err) {
            if (DocumentPicker.isCancel(err))
                console.log("User cancelled the upload", err);
            else
                console.log(err)
        }
    }

    // const selectDoc = async () => {
    //     try {
    //         const res = await DocumentPicker.pick({
    //           type: [DocumentPicker.types.allFiles],
    //         });
    //         // console.log(res);

    //         // Handle the picked document
    //         handleDocument(res[0]);
    //       } catch (err) {
    //         console.log('Document picking error:', err);
    //       }
    // }

    const base64ToHex = (base64: any) => {
        const decodedData = Buffer.from(base64, 'base64');
        const hexString = decodedData.toString('binary');

        // console.log(hexString);

        return hexString;
    };

    const handleDocument = async (document: any) => {
        try {
            if (!document.uri) {
                throw new Error('Invalid document object or URI is missing');
            }

            const contents = await RNFS.readFile(document.uri, 'base64');

            const hexaDecString = base64ToHex(contents);


            return (hexaDecString);
        } catch (err) {
            console.log('Error handling document:', err);
        }
    };


    const dispatch = useDispatch();

    const [checked, setChecked] = React.useState(
        "self"
    );
    useEffect(() => {
        if (serviceData) {

            if (serviceData.id) {
                setChecked(
                    serviceData.id ? serviceData.leaveFor == 2 ? 'drs' : 'self' : 'self');
                getDepartmentById(serviceData.department.id);
                handelChangeStatusToDRs();
            }

            if (serviceData.leaveFor == 2) {
                handelChangeDREmployee({
                    label: serviceData.leaveDates.id_employee,
                    value: serviceData.leaveDates.id_employee,
                })
            }
            // console.log(checked);
        }
    }, [serviceData])
    const handleChange = (item: any) => {
        setPriority(item);
        setServiceDataInput({
            ...serviceDataInput,
            priority: item.value
        });
    };

    const handelChangeStatusToSelf = () => {
        setServiceDataInput({ ...serviceDataInput, leaveFor: 1 });
        setChecked('self');
    };
    const removingError = () => {
        setError([]);
    }
    const handelChangeStatusToDRs = () => {
        dispatch(fetchDRSEmployeeData(`users/drs-list`) as any);
        setServiceDataInput({ ...serviceDataInput, leaveFor: 0 });
        setChecked('drs');
    };

    const { isLoading, error, drsEmployeeData } = useSelector(dRSEmployeeData);
    const [drsList, setDrsList] = useState<any>(null);
    // console.log("drs lint length :- ", drsList);

    const [drsEmpSelected, setEmpdrsSelected] = useState({
        label: '',
        value: ''
    });

    const [employeeError, SetEmployeeError] = useState<boolean>(false);
    const [projecGroupError, setProjectGroupError] = useState<boolean>(false)

    useEffect(() => {
        if (drsEmployeeData) {
            setDrsList(
                drsEmployeeData?.DRs?.map((item: any) => ({
                    label: item.employeeName,
                    value: item.userId
                }))
            );
        }
    }, [drsEmployeeData]);

    const handelChangeDREmployee = (item: any) => {
        if (checked == 'drs') {
            setEmpdrsSelected(item);
            setServiceDataInput({
                ...serviceDataInput,
                employeeId: item.value
            });
        }
    };

    useEffect(() => {
        if (checked !== 'drs') {
            setServiceDataInput({
                ...serviceDataInput,
                employeeId: ''
            });
        }
    }, [checked]);

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.parentContainer}>
                    <RNText
                        style={[
                            styles.titleText,
                            {
                                textAlign: 'center',
                                marginVertical: 10
                            }
                        ]}
                    >
                        {serviceData?.srId
                            ? serviceData?.srId
                            : 'Create new Service Request'}
                    </RNText>
                    <View style={{ gap: 4 }}>
                        <RNText style={styles.departmentTxt}>
                            {stringText.Department}
                            <RNText style={styles.importantSign}>*</RNText>
                        </RNText>
                        <Dropdown
                            style={[
                                styles.dropDown,
                                { opacity: serviceData.id ? 0.5 : 1 }
                            ]}
                            data={DeparmentDropDownData}
                            placeholderStyle={{ color: color.BLACK }}
                            itemTextStyle={{ color: color.BLACK }}
                            selectedTextStyle={{ color: color.BLACK }}
                            maxHeight={600}
                            labelField="label"
                            valueField="value"
                            placeholder={stringText.SelectDepartment}
                            value={
                                department.label
                                    ? {
                                        label: department.label,
                                        value: department.value
                                    }
                                    : DeparmentDropDownData[0]
                            }
                            disable={serviceData.id ? true : false}
                            // onFocus={() => setIsFocus(true)}
                            onChange={(item) => {
                                setDepartment(item);
                                getDepartmentById(item.value.id);
                                serviceData?.id
                                    ? setServiceData({
                                        ...serviceData,
                                        department: {
                                            id: +item.value.id,
                                            dept_code: item.value.dept_code,
                                            dept_name: item.value.dept_name
                                        }
                                    })
                                    : setServiceDataInput({
                                        ...serviceDataInput,
                                        department: item.value
                                    });
                                removingError();
                            }}
                        />
                        {errors.department && (
                            <RNText style={styles.errorText}>
                                {errors.department}
                            </RNText>
                        )}
                    </View>
                    <View style={{ gap: 4 }}>
                        <RNText style={styles.requestTypeText}>
                            {stringText.RequestType}
                            <RNText style={styles.importantSign}>*</RNText>
                        </RNText>
                        <Dropdown
                            style={[
                                styles.dropDown,
                                { opacity: serviceData.id ? 0.5 : 1 }
                            ]}
                            data={requestTypeDataFromDB}
                            placeholderStyle={{ color: color.BLACK }}
                            itemTextStyle={{ color: color.BLACK }}
                            selectedTextStyle={{ color: color.BLACK }}
                            maxHeight={600}
                            labelField="label"
                            valueField="value"
                            placeholder={stringText.SelectType}
                            value={requestType}
                            disable={serviceData.id ? true : false}
                            onChange={(item: any) => {
                                setRequestType({
                                    label: item.label,
                                    value: item.value
                                });
                                serviceData.id
                                    ? setServiceData({
                                        ...serviceData,
                                        issues: item.value
                                    })
                                    : setServiceDataInput({
                                        ...serviceDataInput,
                                        issues: item.value
                                    });
                                removingError();
                            }}
                        />
                        {errors.issues && (
                            <RNText style={styles.errorText}>
                                {errors.issues}
                            </RNText>
                        )}
                    </View>

                    {requestType?.value?.id == '80' &&
                        department?.value?.id == '3'
                        && drsList !== null
                        ? (
                            <>
                                <View
                                    style={{
                                        gap: 4
                                    }}
                                >
                                    <RNText style={styles.descriptionText}>
                                        {stringText.LeaveFor}
                                        <RNText style={styles.importantSign}>
                                            *
                                        </RNText>
                                    </RNText>
                                    <View style={{ flexDirection: 'column' }}>
                                        <TouchableOpacity
                                            style={{
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                opacity: serviceData.id ? 0.4 : 1
                                            }}
                                            onPress={() =>
                                                serviceData.id
                                                    ? ''
                                                    : handelChangeStatusToSelf()
                                            }
                                        >
                                            <RadioButton.Item
                                                mode="android"
                                                style={{ marginLeft: -15, marginBottom: -5 }}
                                                position="leading"
                                                label="Self"
                                                color={color.BLACK}
                                                value="self"
                                                onPress={() =>
                                                    serviceData.id
                                                        ? ''
                                                        : setChecked('self')
                                                }
                                                status={
                                                    checked === 'self'
                                                        ? 'checked'
                                                        : 'unchecked'
                                                }
                                            />
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            onPress={() => {
                                                if (!serviceData.id) {
                                                    SetEmployeeError(false);
                                                    setChecked('drs');
                                                    handelChangeStatusToDRs();
                                                }
                                            }}
                                            style={{
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                opacity: serviceData.id ? 0.4 : 1
                                            }}
                                        >
                                            <RadioButton.Item
                                                mode="android"
                                                style={{ marginLeft: -15 }}
                                                position="leading"
                                                label="DRs"
                                                color={color.BLACK}
                                                value="drs"
                                                onPress={() => {
                                                    if (!serviceData.id) {
                                                        SetEmployeeError(false);
                                                        setChecked('drs');
                                                        handelChangeStatusToDRs();
                                                    }
                                                }}
                                                status={
                                                    checked === 'drs'
                                                        ? 'checked'
                                                        : 'unchecked'
                                                }
                                            />
                                        </TouchableOpacity>

                                    </View>

                                    {isLoading ? (
                                        <RNActivityIndicator
                                            animating={isLoading}
                                        />
                                    ) : (
                                        checked === 'drs' &&
                                        drsList && (
                                            <>
                                                <RNText style={styles.titleText}>
                                                    DR's List
                                                </RNText>
                                                <Dropdown
                                                    style={[
                                                        styles.dropDown,
                                                        {
                                                            opacity: serviceData.id
                                                                ? 0.5
                                                                : 1
                                                        }
                                                    ]}
                                                    data={drsList}
                                                    placeholderStyle={{
                                                        color: color.BLACK
                                                    }}
                                                    itemTextStyle={{
                                                        color: color.BLACK
                                                    }}
                                                    selectedTextStyle={{
                                                        color: color.BLACK
                                                    }}
                                                    maxHeight={600}
                                                    labelField="label"
                                                    valueField="value"
                                                    placeholder={
                                                        stringText.SelectEmployee
                                                    }
                                                    value={drsEmpSelected}
                                                    disable={
                                                        serviceData.id
                                                            ? true
                                                            : false
                                                    }
                                                    // onFocus={() => setIsFocus(true)}
                                                    onChange={(item) => {
                                                        SetEmployeeError(false);
                                                        handelChangeDREmployee(
                                                            item
                                                        );
                                                    }}
                                                />
                                                {employeeError === true && (
                                                    <RNText
                                                        style={styles.errorText}
                                                    >
                                                        Please Select Employee
                                                    </RNText>
                                                )}
                                            </>
                                        )
                                    )}
                                </View>
                            </>
                        ) : null}

                    {requestType?.value?.id == '80' &&
                        department?.value?.id == '3' ? (
                        <>
                            <View>
                                <View style={styles.ButtonImg}>
                                    <View style={styles.datePickerLableWrapper}>
                                        <RNText style={styles.datePickerLable}>
                                            {stringText.StartDate}
                                            <RNText style={styles.importantSign}>
                                                *
                                            </RNText>
                                        </RNText>
                                        <TouchableOpacity
                                            onPress={() =>
                                                serviceData.id
                                                    ? ''
                                                    : setStartDateOpen(true)
                                            }
                                            style={[
                                                styles.datePickerWrapper,
                                                {
                                                    opacity: serviceData.id
                                                        ? 0.4
                                                        : 1
                                                }
                                            ]}
                                        >
                                            <RNText
                                                children={`${moment(
                                                    serviceData.leaveDates
                                                        ?.leave_start_date
                                                        ? serviceData.leaveDates
                                                            ?.leave_start_date
                                                        : startDate
                                                ).format('DD/MM/YYYY')}`}
                                                style={[
                                                    styles.inputText,
                                                    {
                                                        borderColor:
                                                            errors.leaveDates
                                                                ? color.DARK_RED
                                                                : color.GREY_COLOR,
                                                        color: errors.leaveDates
                                                            ? color.DARK_RED
                                                            : color.GREY_COLOR
                                                    }
                                                ]}
                                            />
                                            <RNImage
                                                source={require('../../assets/Images/calender.png')}
                                                style={styles.calenderView}
                                            />
                                        </TouchableOpacity>
                                    </View>
                                    <View style={styles.datePickerLableWrapper}>
                                        <RNText style={styles.datePickerLable}>
                                            {stringText.EndDate}
                                            <RNText style={styles.importantSign}>
                                                *
                                            </RNText>
                                        </RNText>
                                        <TouchableOpacity
                                            onPress={() =>
                                                serviceData.id
                                                    ? ''
                                                    : setEndDateOpen(true)
                                            }
                                            style={[
                                                styles.datePickerWrapper,
                                                {
                                                    opacity: serviceData.id
                                                        ? 0.4
                                                        : 1
                                                }
                                            ]}
                                        >
                                            <RNText
                                                children={`${moment(
                                                    serviceData.leaveDates
                                                        ?.leave_end_date
                                                        ? serviceData.leaveDates
                                                            ?.leave_end_date
                                                        : endDate
                                                ).format('DD/MM/YYYY')}`}
                                                style={[
                                                    styles.inputText,
                                                    {
                                                        borderColor:
                                                            errors.leaveDates
                                                                ? color.DARK_RED
                                                                : color.GREY_COLOR,
                                                        color: errors.leaveDates
                                                            ? color.DARK_RED
                                                            : color.GREY_COLOR
                                                    }
                                                ]}
                                            />
                                            <RNImage
                                                source={require('../../assets/Images/calender.png')}
                                                style={styles.calenderView}
                                            />
                                        </TouchableOpacity>
                                    </View>

                                </View>

                                {errors.leaveDates && (
                                    <RNText style={styles.errorText}>
                                        {errors.leaveDates}
                                    </RNText>
                                )}

                                <DatePicker
                                    modal
                                    open={startDateOpen}
                                    date={startDate}
                                    onConfirm={(date) => {
                                        setStartDateOpen(false);
                                        setStartDate(date);
                                        // setServiceDataInput({
                                        //     ...serviceDataInput,
                                        //     leaveDates: {
                                        //         ...serviceDataInput.leaveDates,
                                        //         leave_start_date:date
                                        //     }
                                        // });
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
                                        setEndDateOpen(false);
                                        setEndDate(date);
                                        // setServiceDataInput({
                                        //     ...serviceDataInput,
                                        //     leaveDates: {
                                        //         ...serviceDataInput.leaveDates,
                                        //         leave_end_date:date
                                        //     }
                                        // });
                                    }}
                                    onCancel={() => {
                                        setEndDateOpen(false);
                                    }}
                                    mode="date"
                                />
                            </View>
                        </>
                    ) : null}


                    <View style={{ gap: 4 }}>
                        <RNText style={styles.titleText}>
                            {stringText.Title}
                            <RNText style={styles.importantSign}>*</RNText>
                        </RNText>
                        <TextInput
                            style={[
                                styles.titleTextInput,
                                { opacity: serviceData.title ? 0.5 : 1 }
                            ]}
                            placeholder={stringText.EnterTitle}
                            numberOfLines={1}
                            editable={serviceData.title ? false : true}
                            value={
                                serviceData.id
                                    ? serviceData.title
                                    : serviceDataInput.title
                            }
                            onChangeText={(e) => {
                                serviceData.id
                                    ? setServiceData({
                                        ...serviceData,
                                        title: e
                                    })
                                    : setServiceDataInput({
                                        ...serviceDataInput,
                                        title: e
                                    });

                                removingError();


                            }}
                        />
                        {errors.title && (
                            <RNText style={styles.errorText}>
                                {errors.title}
                            </RNText>
                        )}
                    </View>
                    <View style={{ gap: 4 }}>
                        <RNText style={styles.descriptionText}>
                            {stringText.Description}
                            <RNText style={styles.importantSign}>*</RNText>
                        </RNText>
                        <RNTextInput
                            style={[
                                styles.descriptionTextInput,
                                { opacity: serviceData.description ? 0.5 : 1 }
                            ]}
                            placeHolder={stringText.EnterShortDescription}
                            isMultiline={true}
                            handelOnChange={(e) => {
                                serviceData.id
                                    ? setServiceData({
                                        ...serviceData,
                                        description: e
                                    })
                                    : setServiceDataInput({
                                        ...serviceDataInput,
                                        description: e
                                    });
                                removingError();
                            }}

                            editable={serviceData.description ? false : true}
                            inputValue={
                                serviceData.id
                                    ? serviceData.description
                                    : serviceDataInput.description
                            }
                        />
                        {errors.description && (
                            <RNText style={styles.errorText}>
                                {errors.description}
                            </RNText>
                        )}
                    </View>
                    {requestType?.value?.id == '80' &&
                        department?.value?.id == '3' ? (
                        <>
                            <View>
                                <RNText style={styles.projectText}>
                                    {stringText.ProjectGroup}
                                    <RNText style={styles.importantSign}>*</RNText>
                                </RNText>
                                <TextInput
                                    keyboardType='email-address'
                                    style={[
                                        styles.titleTextInput,
                                        { opacity: serviceData.project_group ? 0.5 : 1 }
                                    ]}
                                    placeholder={stringText.ProjectGroupEmail}
                                    multiline={true}
                                    onChangeText={(e) => {
                                        serviceData.id
                                            ? setServiceData({
                                                ...serviceData,
                                                project_group: e
                                            })
                                            : setServiceDataInput({
                                                ...serviceDataInput,
                                                project_group: e
                                            });
                                        removingError();
                                    }}
                                    editable={serviceData.id ? false : true}
                                    value={
                                        serviceData.id
                                            ? serviceData.project_group
                                            : serviceDataInput.project_group
                                    }
                                />
                                {errors.project_group && (
                                    <RNText style={styles.errorText}>
                                        {errors.project_group}
                                    </RNText>
                                )}
                            </View>
                        </>
                    ) : null}
                    {projecGroupError === true && (
                        <RNText style={styles.errorText}>
                            Please enter project group comma-separated.
                        </RNText>
                    )}
                    {
                        requestType?.value?.id == 34 &&
                            department?.value.id == 4 ? (
                            <>

                                <View>
                                    <RNText style={styles.projectText}>
                                        {stringText.Amount}
                                        <RNText style={styles.importantSign}>*</RNText>
                                    </RNText>
                                    <RNTextInput
                                        style={[
                                            styles.titleTextInput,
                                            { opacity: serviceData.id ? 0.5 : 1 }
                                        ]}
                                        placeholder={stringText.Amount}
                                        keyboardType="numeric"
                                        onChangeText={(e) => {
                                            serviceData?.id
                                                ? setServiceData({
                                                    ...serviceData,
                                                    amount: e
                                                })
                                                : setServiceDataInput({
                                                    ...serviceDataInput,
                                                    amount: e
                                                });
                                            removingError();
                                        }}
                                        editable={serviceData.id ? false : true}
                                        value={
                                            serviceData.id
                                                ? serviceData.amount
                                                : serviceDataInput.amount
                                        }
                                    />
                                    {errors.amount && (
                                        <RNText style={styles.errorText}>
                                            {errors.amount}
                                        </RNText>
                                    )}
                                </View>
                            </>
                        ) : null
                    }
                    <View style={{ gap: 4 }}>
                        <RNText style={styles.priorityText}>
                            {stringText.Priority}
                            <RNText style={styles.importantSign}>*</RNText>
                        </RNText>
                        <Dropdown
                            style={[
                                styles.dropDown,
                                { opacity: serviceData.id ? 0.4 : 1 }
                            ]}
                            data={priorityData}
                            placeholderStyle={{ color: color.BLACK }}
                            itemTextStyle={{ color: color.BLACK }}
                            selectedTextStyle={{ color: color.BLACK }}
                            maxHeight={600}
                            labelField="label"
                            valueField="value"
                            disable={serviceData.id ? true : false}
                            placeholder={stringText.Priority}
                            value={priority}
                            onChange={handleChange}
                        />
                        {errors.priority && (
                            <RNText style={styles.errorText}>
                                {errors.priority}
                            </RNText>
                        )}
                    </View>
                    <View style={{ gap: 4 }}>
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
                            value={currentStatus}
                            disable={true}
                            onChange={(item: any) => {
                                setCurrentStatus(item.value);
                            }}
                        />
                    </View>
                    {
                        (requestType?.value?.id == '34' &&
                            department?.value.id == '4') ||
                            (requestType?.value?.id == '89' &&
                                department?.value.id == '11') ? (
                            <>
                                <RNText style={styles.statusText}>
                                    Upload File
                                    <RNText style={styles.importantSign}>*</RNText>
                                </RNText>
                                <View style={{ flexDirection: 'row', columnGap: 20, alignItems: 'center' }}>
                                    <TouchableOpacity
                                        onPress={selectDoc}
                                        style={{ borderWidth: 1, borderRadius: 20, width: '40%', padding: 10, alignItems: 'center', alignContent: 'center', backgroundColor: color.ACCENT_BLUE, opacity: serviceData.id ? 0.5 : 1 }}
                                        disabled={serviceData.id ? true : false}>
                                        <RNText style={{ color: color.WHITE }}>{stringText.UploadFile}</RNText>
                                    </TouchableOpacity>
                                    {serviceData.id ? <RNText>{serviceData.file_paths ? serviceData.file_paths : "---"}</RNText> :
                                        <RNText>{selectedFile != null && selectedFile.originalname ? selectedFile.originalname : "No File Selected"}</RNText>
                                    }
                                </View>
                            </>
                        ) : null
                    }
                    {/* {
                        requestType?.value?.id == '89' &&
                            department?.value.id == '11' ? (
                            <>
                                <RNText style={styles.statusText}>
                                    {stringText.UploadFile}
                                    <RNText style={styles.importantSign}>*</RNText>
                                </RNText>
                                <View style={{ flexDirection: 'row', columnGap: 20, alignItems: 'center' }}>
                                    <TouchableOpacity
                                        onPress={selectCv}
                                        style={{ borderWidth: 1, borderRadius: 20, width: '40%', padding: 10, alignItems: 'center', alignContent: 'center', backgroundColor: color.ACCENT_BLUE, opacity: serviceData.id ? 0.5 : 1 }}
                                        disabled={serviceData.id ? true : false}>
                                        <RNText style={{ color: color.WHITE }}>{stringText.UploadFile}</RNText>
                                    </TouchableOpacity>
                                    {serviceData.id ? <RNText>{serviceData.file_paths ? serviceData.file_paths : "---"}</RNText> :
                                        <RNText>{selectedFile != null && selectedFile[0].name ? selectedFile[0].name : "No File Selected"}</RNText>
                                    }
                                </View>
                            </>
                        ) : null
                    } */}

                </View>
                {!serviceData.id && (
                    <View style={styles.buttonContainer}>
                        <RNButton
                            handelOnPress={() => {
                                if (!props.isFormValid(serviceDataInput)) {
                                    return;
                                }
                                if (checked == 'drs') {

                                    if (
                                        employeeError == false &&
                                        drsEmpSelected.value != ''
                                    ) {
                                        handelSave(serviceDataInput);
                                    } else {
                                        SetEmployeeError(true);
                                    }
                                } else {
                                    handelSave(serviceDataInput);
                                }
                            }}
                            style={styles.createButton}
                        >
                            <RNText style={styles.createText}>
                                {stringText.Save}
                            </RNText>
                        </RNButton>
                    </View>
                )}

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
                        {serviceData.comments
                            .sort(
                                (a, b) =>
                                    new Date(b.created_at).getTime() -
                                    new Date(a.created_at).getTime()
                            )
                            .map((comment) => (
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
                handelPostComment={handelPostComment}
            />
            <ErrorHandlerPopup
                errorHandlerClicked={errorHandlerClicked}
                errorHandlerMessage={errorHandlerMessage}
                visible={errorHandlerVisibility}
            />
            <Spinner animating={fetching} />
        </SafeAreaView>
    );
};

export default EditServiceRequestsView;