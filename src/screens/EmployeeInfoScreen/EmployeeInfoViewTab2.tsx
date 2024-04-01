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

const EmployeeInfoViewTab2: React.FC<EmployeeInfoScreen> = () => {
    const [designation, setDesignation] = useState()
    const [designationDropDown, setDesignationDropDown] = useState<[]>([])
    const [designationBand, setDesignationBand] = useState('')
    const [designationBandDropDown, setDesignationBandDropDown] = useState<[]>([])
    const [manager, setManager] = useState('')
    const [managerDropDown, setManagerDropDown] = useState<[]>([])
    const [firstWeekend, setFirstWeekend] = useState('')
    const [secondWeekend, setSecondWeekend] = useState('')
    const [experience, setExperience] = useState('')
    const [agreementDropDown, setAgreementDropDown] = useState<[]>([])
    const [agreement, setAgreement] = useState('')
    const [notice, setNotice] = useState('')
    const [typeOfRelieving, setTypeOfRelieving] = useState('')
    const [underNotice, setUnderNotice] = useState('No')

    const [isFocusDesignation, setIsFocusDesignation] = useState(false);
    const [isFocusDesignationBand, setIsFocusDesignationBand] = useState(false);
    const [isFocusManager, setIsFocusManager] = useState(false)
    const [isFocusFirstWeekend, setIsFocusFirstWeekend] = useState(false)
    const [isFocusSecondWeekend, setIsFocusSecondWeekend] = useState(false)
    const [isFocusExperience, setIsFocusExperience] = useState(false)
    const [isFocusAgreement, setIsFocusAgreement] = useState(false)
    const [isFocusNotice, setIsFocusNotice] = useState(false)
    const [isFocusTypeRelieving, setIsFocusTypeRelieving] = useState(false)
    
    const [referredBy, setReferredBy] = useState('')
    const [tShirtSize, setTShirtSize] = useState('')
    const [pfChecked, setPfChecked] = useState('Yes')
    const [firstPerfomance, setFirstPerfomance] = useState('No')
    const [idCard, setIdCard] = useState('No')
    const [mediclaim, setMediclaim] = useState('No')
    const [underPerformance, setunderPerformance] = useState('No')
    const [underMaternity, setUnderMaternity] = useState('No')
    const [isFocusTShirtSize, setIsFocusTShirtSize] = useState(false)
    const [isFocusReferredBy, setIsFocusReferredBy] = useState(false)

    const [fetching, setFetching] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);
    const [employeeInfo, setEmployeeInfo] = useState<[]>()

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    const RenderDesignation = () => {
        if (designation || isFocusDesignation) {
            return (
                <RNText style={[styles.label, isFocusDesignation && { color: color.ACCENT_BLUE }]}>
                    Designation
                </RNText>
            );
        }
        return null;
    };

    const RenderDesignationBand = () => {
        if (designationBand || isFocusDesignationBand) {
            return (
                <RNText style={[styles.label, isFocusDesignationBand && { color: color.ACCENT_BLUE }]}>
                    Designation Band
                </RNText>
            );
        }
        return null;
    };

    const RenderManger = () => {
        if (manager || isFocusManager) {
            return (
                <RNText style={[styles.label, isFocusManager && { color: color.ACCENT_BLUE }]}>
                    Manager
                </RNText>
            );
        }
        return null;
    };

    const RenderFirstWeekend = () => {
        if (firstWeekend || isFocusFirstWeekend) {
            return (
                <RNText style={[styles.label, isFocusFirstWeekend && { color: color.ACCENT_BLUE }]}>
                    First Weekend
                </RNText>
            );
        }
        return null;
    };

    const RenderSecondWeekend = () => {
        if (secondWeekend || isFocusSecondWeekend) {
            return (
                <RNText style={[styles.label, isFocusSecondWeekend && { color: color.ACCENT_BLUE }]}>
                    Second Weekend
                </RNText>
            );
        }
        return null;
    };

    const RenderExperienceWhileJoining = () => {
        if (experience || isFocusExperience) {
            return (
                <RNText style={[styles.label, isFocusExperience && { color: color.ACCENT_BLUE }]}>
                    Experience While Joining
                </RNText>
            );
        }
        return null;
    };

    const RenderServiceAgreementPeriod = () => {
        if (agreement || isFocusAgreement) {
            return (
                <RNText style={[styles.label, isFocusAgreement && { color: color.ACCENT_BLUE }]}>
                    Service Agreement Period
                </RNText>
            );
        }
        return null;
    };

    const RenderNoticePeriod = () => {
        if (notice || isFocusNotice) {
            return (
                <RNText style={[styles.label, isFocusNotice && { color: color.ACCENT_BLUE }]}>
                    Notice Period
                </RNText>
            );
        }
        return null;
    };

    const RenderTypeOfRelieving = () => {
        if (typeOfRelieving || isFocusTypeRelieving) {
            return (
                <RNText style={[styles.label, isFocusTypeRelieving && { color: color.ACCENT_BLUE }]}>
                    Type Of Relieving
                </RNText>
            );
        }
        return null;
    };

    // designation         setDesignationDropDown
    useEffect(() => {
        setFetching(true)
        httpGet(`/users/designation`)
            .then((response: any) => {
                const designationData = JSON.parse(response)?.data;
                
                if (designationData) {
                    setDesignationDropDown(designationData)
                    // console.log("Designation Data :- ", designationData)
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

    // designation-band        setDesignationBandDropDown
    useEffect(() => {
        setFetching(true)
        httpGet(`/users/designation-band`)
            .then((response: any) => {
                const designationBandData = JSON.parse(response)?.data;
                    // console.log("Designation Band Data :- ", designationBandData);
                    if (designationBandData) {
                    setDesignationBandDropDown(designationBandData)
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

    //  getAllEmployees         setManagerDropDown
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

    // service-agreement        setAgreement
    useEffect(() => {
        setFetching(true)
        httpGet(`users/service-agreement`)
            .then((response: any) => {
                const agreementData = JSON.parse(response)?.data;
                if (agreementData) {
                    setAgreementDropDown(agreementData)
                    // console.log("Agreement Data :- ", agreementData);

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
    
    // emp-info        setEmployeeInfo
    useEffect(() => {
        setFetching(true)
        httpGet(`/users/emp-info`)
            .then((response: any) => {
                const employeeInfodata = JSON.parse(response)?.data;
                if (employeeInfodata) {
                    setEmployeeInfo(employeeInfodata)
                    console.log("Employee Information Data :- ", employeeInfodata);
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
    }, [])

    return (
        <SafeAreaView>
            <ScrollView>
                <View style={styles.container}>
                    <View style={styles.Info}>
                        <View style={{ position: 'relative' }}>
                            <RenderDesignation />
                            <Dropdown
                                style={[styles.dropdown, isFocusDesignation && { borderColor: color.DARK_BLUE }]}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={designationDropDown.map(item => ({ label: item.desc, value: item.id }))}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={!isFocusDesignation ? 'Designation' : '...'}
                                // value={designation.label ? {
                                //     label: designation.desc,
                                //     value: designation.value
                                // }
                                // :null}
                                value={designation}
                                // disable={true}
                                onFocus={() => setIsFocusDesignation(true)}
                                onBlur={() => setIsFocusDesignation(false)}
                                onChange={item => {
                                    setDesignation(item.value);
                                    setIsFocusDesignation(false);
                                }}
                            />
                        </View>

                        <View style={{ position: 'relative' }}>
                            <RenderDesignationBand />
                            <Dropdown
                                style={[styles.dropdown, isFocusDesignationBand && { borderColor: color.DARK_BLUE }]}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={designationBandDropDown.map(item => ({label: item.band_title , value: item.id}))}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={!isFocusDesignationBand ? 'Designation Band' : '...'}
                                value={designationBand}
                                onFocus={() => setIsFocusDesignationBand(true)}
                                onBlur={() => setIsFocusDesignationBand(false)}
                                onChange={item => {
                                    setDesignationBand(item.value);
                                    setIsFocusDesignationBand(false);
                                }}
                            />
                        </View>
                        <View style={{ position: 'relative' }}>
                            <RenderManger />
                            <Dropdown
                                style={[styles.dropdown, isFocusManager && { borderColor: color.DARK_BLUE }]}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={managerDropDown.map(item => ({label: item.info , value: item.id}))}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={!isFocusManager ? 'Manager' : '...'}
                                value={manager}
                                onFocus={() => setIsFocusManager(true)}
                                onBlur={() => setIsFocusManager(false)}
                                onChange={item => {
                                    setManager(item.value)
                                    setIsFocusManager(false);
                                }}
                            />
                        </View>
                        <View style={{ position: 'relative' }}>
                            <RenderFirstWeekend />
                            <Dropdown
                                style={[styles.dropdown, isFocusFirstWeekend && { borderColor: color.DARK_BLUE }]}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={WeekendData}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={!isFocusFirstWeekend ? 'First Weekend' : '...'}
                                value={firstWeekend}
                                onFocus={() => setIsFocusFirstWeekend(true)}
                                onBlur={() => setIsFocusFirstWeekend(false)}
                                onChange={item => {
                                    setFirstWeekend(item.value);
                                    setIsFocusFirstWeekend(false);
                                }}
                            />
                        </View>
                        <View style={{ position: 'relative' }}>
                            <RenderSecondWeekend />
                            <Dropdown
                                style={[styles.dropdown, isFocusSecondWeekend && { borderColor: color.DARK_BLUE }]}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={WeekendData}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={!isFocusSecondWeekend ? 'Second Weekend' : '...'}
                                value={secondWeekend}
                                onFocus={() => setIsFocusSecondWeekend(true)}
                                onBlur={() => setIsFocusSecondWeekend(false)}
                                onChange={item => {
                                    setSecondWeekend(item.value);
                                    setIsFocusSecondWeekend(false);
                                }}
                            />
                        </View>
                        <RNText>
                            {stringText.HireData}
                        </RNText>
                        <RNText style={styles.infoField}>
                            03/12/2024
                        </RNText>
                        <View style={{ position: 'relative' }}>
                            <RenderExperienceWhileJoining />
                            <Dropdown
                                style={[styles.dropdown, isFocusExperience && { borderColor: color.DARK_BLUE }]}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={designationBandData}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={!isFocusExperience ? 'Experience While Joining' : '...'}
                                value={designationBand}
                                onFocus={() => setIsFocusExperience(true)}
                                onBlur={() => setIsFocusExperience(false)}
                                onChange={item => {
                                    setExperience(item.value);
                                    setIsFocusExperience(false);
                                }}
                            />
                        </View>
                        <View style={{ position: 'relative' }}>
                            <RenderServiceAgreementPeriod />
                            <Dropdown
                                style={[styles.dropdown, isFocusAgreement && { borderColor: color.DARK_BLUE }]}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={agreementData}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={!isFocusAgreement ? 'Service Agreement Period' : '...'}
                                value={agreement}
                                onFocus={() => setIsFocusAgreement(true)}
                                onBlur={() => setIsFocusAgreement(false)}
                                onChange={item => {
                                    setAgreement(item.value);
                                    setIsFocusAgreement(false);
                                }}
                            />
                        </View>
                        <RNText>
                            {stringText.ServiceAgreementAmount}
                        </RNText>
                        <RNText style={styles.infoField}>
                            75000
                        </RNText>
                        <RNText>
                            {stringText.UnderNotice}
                        </RNText>
                        <RadioButton.Group
                            onValueChange={newValue => setUnderNotice(newValue)}
                            value={underNotice}
                        >
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <RadioButton value="yes" />
                                <RNText>Yes</RNText>
                            </View>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <RadioButton value="no" />
                                <RNText>No</RNText>
                            </View>
                        </RadioButton.Group>
                        <View style={{ position: 'relative' }}>
                            <RenderNoticePeriod />
                            <Dropdown
                                style={[styles.dropdown, isFocusNotice && { borderColor: color.DARK_BLUE }]}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={designationBandData}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={!isFocusNotice ? 'Notice Period' : '...'}
                                value={designationBand}
                                onFocus={() => setIsFocusNotice(true)}
                                onBlur={() => setIsFocusNotice(false)}
                                onChange={item => {
                                    setNotice(item.value);
                                    setIsFocusNotice(false);
                                }}
                            />
                        </View>
                        <View style={{ position: 'relative' }}>

                            <RenderTypeOfRelieving />
                            <Dropdown
                                style={[styles.dropdown, isFocusTypeRelieving && { borderColor: color.DARK_BLUE }]}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={designationBandData}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={!isFocusTypeRelieving ? 'Type Of Relieving' : '...'}
                                value={designationBand}
                                onFocus={() => setIsFocusTypeRelieving(true)}
                                onBlur={() => setIsFocusTypeRelieving(false)}
                                onChange={item => {
                                    setTypeOfRelieving(item.value);
                                    setIsFocusTypeRelieving(false);
                                }}
                            />
                        </View>
                    </View>

                </View>
            </ScrollView>
        </SafeAreaView>
    )
}
export default EmployeeInfoViewTab2;
