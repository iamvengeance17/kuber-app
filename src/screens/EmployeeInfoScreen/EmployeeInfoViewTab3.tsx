import React, { useEffect, useState } from "react";
import { SafeAreaView, ScrollView, View } from "react-native";
import RNText from "../../component/RNText";
import styles from "../EmployeeInfoScreen/styles";
import { stringText } from "../../utils/constants/stringsText";
import { RadioButton } from 'react-native-paper';
import { Dropdown } from "react-native-element-dropdown";
import { color } from "../../utils/constants/color";
import AntDesign from "react-native-vector-icons/AntDesign"
import { httpGet } from "../../utils/http";

type EmployeeInfoScreen = {
    navigation: any
}

const designationData = [
    { label: 'Technical Training Manager', value: '1' },
    { label: 'Associate Software Developer', value: '2' },
    { label: 'Account Manager (Telco Partner Manager)', value: '3' },
    { label: 'Senior System Maintenance Specialist', value: '4' },
]

const designationBandData = [
    { label: 'L1', value: '1' },
    { label: 'L2', value: '2' }
]

const WeekendData = [
    { label: 'Sunday', value: 'Sunday' },
    { label: 'Monday', value: 'Monday' },
    { label: 'Tuesday', value: 'Tuesday' },
    { label: 'Wednesday', value: 'Wednesday' },
    { label: 'Thursday', value: 'Thursday' },
    { label: 'Friday', value: 'Friday' },
    { label: 'Saturday', value: 'Saturday' }
]

const agreementData = [
    { label: '24', value: '1' },
    { label: '18', value: '2' },
    { label: '12', value: '3' },
]

const EmployeeInfoViewTab3: React.FC<EmployeeInfoScreen> = () => {
    const [managerDropDown, setManagerDropDown] = useState<[]>([])
    const [manager, setManager] = useState('')
    const [referredBy, setReferredBy] = useState(null)
    const [tShirtSize, setTShirtSize] = useState('')

    const [firstPerfomance, setFirstPerfomance] = useState('')
    const [idCard, setIdCard] = useState('')
    const [mediclaim, setMediclaim] = useState('')
    const [underPerformance, setUnderPerformance] = useState('')
    const [underMaternity, setUnderMaternity] = useState('')

    const [isFocusTShirtSize, setIsFocusTShirtSize] = useState(false)
    const [isFocusReferredBy, setIsFocusReferredBy] = useState(false)

    const [fetching, setFetching] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);
    const [employeeInfo, setEmployeeInfo] = useState<any>('')

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };



    const RenderTShirtSize = () => {
        if (tShirtSize || isFocusTShirtSize) {
            return (
                <RNText style={[styles.label, isFocusTShirtSize && { color: color.ACCENT_BLUE }]}>
                    T-Shirt Size
                </RNText>
            );
        }
        return null;
    };

    const RenderReferredBy = () => {
        if (referredBy || isFocusReferredBy) {
            return (
                <RNText style={[styles.label, isFocusReferredBy && { color: color.ACCENT_BLUE }]}>
                    Referred By
                </RNText>
            );
        }
        return null;
    };

    useEffect(() => {
        setFetching(true)
        httpGet(`/users/emp-info`)
            .then((response: any) => {
                const employeeInfodata = JSON.parse(response)?.data;
                if (employeeInfodata) {
                    setEmployeeInfo(employeeInfodata);
                    setFirstPerfomance(employeeInfodata.first_performance_review.toString());
                    setIdCard(employeeInfodata.id_card_issued.toString());
                    setMediclaim(employeeInfodata.mediclaim_issued.toString());
                    setUnderMaternity(employeeInfodata.under_maternity.toString());
                    setUnderPerformance(employeeInfodata.under_performance_review.toString());
                    setReferredBy(employeeInfodata.referred_by)
                }  
                setFetching(false)
            })
            .catch((err) => {
                setFetching(false);
                if (
                    err?.response?.data?.message !== undefined &&
                    err?.response?.data?.message !== null &&
                    err?.response?.data?.message !== ''
                ) {
                    errorHandlerClicked(true, err?.response?.data?.message);
                } else {
                    errorHandlerClicked(
                        true,
                        `${stringText.SomethingWentwrong}`
                    );
                }
            })
    }, [])

    // Get All Employee
    useEffect(() => {
        setFetching(true)
        httpGet(`/users/getAllEmployees`)
            .then((response: any) => {
                const managerData = JSON.parse(response)?.data;
                if (managerData) {
                    setManagerDropDown(managerData)
                    // console.log("Manager Data :- ", managerData);
                }
                setFetching(false)
            }
            ).catch((err) => {
                setFetching(false);
                if (
                    err?.response?.data?.message !== undefined &&
                    err?.response?.data?.message !== null &&
                    err?.response?.data?.message !== ''
                ) {
                    errorHandlerClicked(true, err?.response?.data?.message);
                } else {
                    errorHandlerClicked(
                        true,
                        `${stringText.SomethingWentwrong}`
                    );
                }
            })
    }, []);

    return (
        <SafeAreaView>
            <ScrollView>
                <View style={styles.container}>
                    <View style={styles.Info}>
                        {/* <RNText style={styles.employeeTxt}>
                            Employee Information
                        </RNText> */}
                        <View style={{ gap: 5 }}>
                            <RNText>
                                {stringText.FirstPerformanceReview}
                            </RNText>
                            <RadioButton.Group
                                onValueChange={newValue => setFirstPerfomance(newValue)}
                                value={firstPerfomance}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <RadioButton value="1" disabled={true} />
                                    <RNText style={{ marginRight: 20 }}>Yes</RNText>
                                    <RadioButton value="0" disabled={true} />
                                    <RNText style={{ marginRight: 20 }}>No</RNText>
                                </View>
                            </RadioButton.Group>
                        </View>
                        <View style={{ gap: 5 }}>
                            <RNText>
                                {stringText.IdCardIssued}
                            </RNText>
                            <RadioButton.Group
                                onValueChange={newValue => setIdCard(newValue)}
                                value={idCard}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <RadioButton value="1" disabled={true} />
                                    <RNText style={{ marginRight: 20 }}>Yes</RNText>
                                    <RadioButton value="0" disabled={true} />
                                    <RNText style={{ marginRight: 20 }}>No</RNText>
                                </View>
                            </RadioButton.Group>
                        </View>
                        <View style={{ gap: 5 }}>
                            <RNText>
                                {stringText.MediclaimIssued}
                            </RNText>
                            <RadioButton.Group
                                onValueChange={newValue => setMediclaim(newValue)}
                                value={mediclaim}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <RadioButton value="1" disabled={true} />
                                    <RNText style={{ marginRight: 20 }}>Yes</RNText>
                                    <RadioButton value="0" disabled={true} />
                                    <RNText style={{ marginRight: 20 }}>No</RNText>
                                </View>
                            </RadioButton.Group>
                        </View>
                        <View style={{ gap: 5 }}>
                            <RNText>
                                {stringText.underPIP}
                            </RNText>
                            <RadioButton.Group
                                onValueChange={newValue => setUnderPerformance(newValue)}
                                value={underPerformance}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <RadioButton value="1" disabled={true} />
                                    <RNText style={{ marginRight: 20 }}>Yes</RNText>
                                    <RadioButton value="0" disabled={true} />
                                    <RNText style={{ marginRight: 20 }}>No</RNText>
                                </View>
                            </RadioButton.Group>
                        </View>
                        <View style={{ gap: 5 }}>
                            <RNText>
                                {stringText.UnderMetrnity}
                            </RNText>
                            <RadioButton.Group
                                onValueChange={newValue => setUnderMaternity(newValue)}
                                value={underMaternity}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <RadioButton value="1" disabled={true} />
                                    <RNText style={{ marginRight: 20 }}>Yes</RNText>
                                    <RadioButton value="0" disabled={true} />
                                    <RNText style={{ marginRight: 20 }}>No</RNText>
                                </View>
                            </RadioButton.Group>
                        </View>
                        <RNText>
                            {stringText.MediclaimNumber}
                        </RNText>
                        <RNText style={styles.infoField}>
                            {employeeInfo.mediclaim_no}
                        </RNText>
                        <View style={{ position: 'relative' }}>
                            <RenderTShirtSize />
                            <Dropdown
                                style={[styles.dropdown, isFocusTShirtSize && { borderColor: color.DARK_BLUE }]}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={designationBandData}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={!isFocusTShirtSize ? 'T-Shirt Size' : '...'}
                                value={tShirtSize}
                                onFocus={() => setIsFocusTShirtSize(true)}
                                onBlur={() => setIsFocusTShirtSize(false)}
                                onChange={item => {
                                    setTShirtSize(item.value);
                                    setIsFocusTShirtSize(false);
                                }}
                            />
                        </View>
                        <View style={{ position: 'relative' }}>
                            <RenderReferredBy />
                            <Dropdown
                                style={[styles.dropdown, isFocusReferredBy && { borderColor: color.DARK_BLUE }]}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={managerDropDown.map(item => ({ label: item.info, value: item.id }))}
                                maxHeight={150}
                                labelField="label"
                                valueField="value"
                                placeholder={!isFocusReferredBy ? 'Referred By' : '...'}
                                value={referredBy}
                                onFocus={() => setIsFocusReferredBy(true)}
                                onBlur={() => setIsFocusReferredBy(false)}
                                onChange={item => {
                                    setReferredBy(item.value);
                                    setIsFocusReferredBy(false);
                                }}
                            />
                        </View>

                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}
export default EmployeeInfoViewTab3;

