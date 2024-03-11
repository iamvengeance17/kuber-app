import React, { useState } from "react";
import { SafeAreaView, ScrollView, View } from "react-native";
import RNText from "../../component/RNText";
import styles from "../EmployeeInfoScreen/styles";
import { stringText } from "../../utils/constants/stringsText";
import { RadioButton } from 'react-native-paper';
import { Dropdown } from "react-native-element-dropdown";
import { color } from "../../utils/constants/color";

import AntDesign from "react-native-vector-icons/AntDesign"


type EmployeeInfoScreen = {
    navigation: any
}

const designationData = [

    { label: 'Technical Training Manager', value: '1' },
    { label: 'Associate Software Developer', value: '2' },
    { label: 'Account Manager (Telco Partner Manager)', value: '3' },
    { label: 'Senior System Maintenance Specialist', value: '4' },
]





const EmployeeInfoView: React.FC<EmployeeInfoScreen> = () => {
    const [designation, setDesignation] = useState('')
    const [pfChecked, setPfChecked] = useState('Yes')
    const [underNotice, setUnderNotice] = useState('No')
    const [firstPerfomance, setFirstPerfomance] = useState('No')
    const [idCard, setIdCard] = useState('No')
    const [mediclaim, setMediclaim] = useState('No')
    const [underPerformance, setunderPerformance] = useState('No')
    const [underMaternity, setUnderMaternity] = useState('No')
    const [checkeds, setCheckeds] = useState('No')


    const [isFocus, setIsFocus] = useState(false);
    const renderLabel = () => {
        if (designation || isFocus) {
            return (
                <RNText style={[styles.label, isFocus && { color: color.ACCENT_BLUE }]}>
                    Desination
                </RNText>
            );
        }
        return null;
    };

    return (
        <SafeAreaView>
            <ScrollView>
                <View style={styles.container}>
                    <View style={styles.Info}>
                        <RNText style={styles.employeeTxt}>
                            Employee Information
                        </RNText>
                        <RNText>
                            {stringText.AaadharNumber}
                        </RNText>
                        <RNText style={styles.infoField}>
                            360312508003
                        </RNText>
                        <RNText>
                            {stringText.PanNumber}
                        </RNText>
                        <RNText style={styles.infoField}>
                            JFXPK0163P
                        </RNText>
                        <RNText>
                            {stringText.PassportNumber}
                        </RNText>
                        <RNText style={styles.infoField}>
                            JFXPK0163P
                        </RNText>
                        <RNText>
                            {stringText.PfApplicable}
                        </RNText>
                        <RadioButton.Group
                            onValueChange={newValue => setPfChecked(newValue)}
                            value={pfChecked}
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
                        <RNText style={styles.infoField}>
                            {stringText.PfNumber}
                        </RNText>
                        <RNText style={styles.infoField}>
                            {stringText.UanNumber}
                        </RNText>
                    </View>
                    <View style={styles.Info}>
                        {/* <RNText>
                            {stringText.Designation}
                        </RNText> */}
                        {renderLabel()}
                        <Dropdown
                            style={[styles.dropdown, isFocus && { borderColor: color.DARK_BLUE }]}
                            placeholderStyle={styles.placeholderStyle}
                            selectedTextStyle={styles.selectedTextStyle}
                            iconStyle={styles.iconStyle}
                            data={designationData}
                            maxHeight={300}
                            labelField="label"
                            valueField="value"
                            placeholder={!isFocus ? 'Select item' : '...'}
                            searchPlaceholder="Search..."
                            value={designation}
                            onFocus={() => setIsFocus(true)}
                            onBlur={() => setIsFocus(false)}
                            onChange={item => {
                                setDesignation(item.value);
                                setIsFocus(false);
                            }}
                        />
                        <RNText>
                            {stringText.DesignationBand}
                        </RNText>
                        <RNText style={styles.infoField}>
                            {stringText.UanNumber}
                        </RNText>
                        <RNText>
                            {stringText.Manager}
                        </RNText>
                        <RNText style={styles.infoField}>
                            {stringText.UanNumber}
                        </RNText>
                        <RNText>
                            {stringText.FirstWeekend}
                        </RNText>
                        <RNText style={styles.infoField}>
                            {stringText.UanNumber}
                        </RNText>
                        <RNText>
                            {stringText.SecondWeekend}
                        </RNText>
                        <RNText style={styles.infoField}>
                            {stringText.UanNumber}
                        </RNText>
                        <RNText>
                            {stringText.HireData}
                        </RNText>
                        <RNText style={styles.infoField}>
                            {stringText.UanNumber}
                        </RNText>
                        <RNText>
                            {stringText.ExperiencewhileJoining}
                        </RNText>
                        <RNText style={styles.infoField}>
                            {stringText.UanNumber}
                        </RNText>
                        <RNText>
                            {stringText.ServiceAgreementPeriod}
                        </RNText>
                        <RNText style={styles.infoField}>
                            {stringText.UanNumber}
                        </RNText>
                        <RNText>
                            {stringText.ServiceAgreementAmount}
                        </RNText>
                        <RNText style={styles.infoField}>
                            {stringText.UanNumber}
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
                        <RNText>
                            {stringText.NoticePeriod}
                        </RNText>
                        <RNText style={styles.infoField}>
                            {stringText.UanNumber}
                        </RNText>
                        <RNText>
                            {stringText.TypeOfRelieving}
                        </RNText>
                        <RNText style={styles.infoField}>
                            {stringText.UanNumber}
                        </RNText>
                    </View>
                    <View style={styles.Info}>
                        <RNText>
                            {stringText.FirstPerformanceReview}
                        </RNText>
                        <RadioButton.Group
                            onValueChange={newValue => setFirstPerfomance(newValue)}
                            value={firstPerfomance}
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
                        <RNText>
                            {stringText.IdCardIssued}
                        </RNText>
                        <RadioButton.Group
                            onValueChange={newValue => setIdCard(newValue)}
                            value={idCard}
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
                        <RNText>
                            {stringText.MediclaimIssued}
                        </RNText>
                        <RadioButton.Group
                            onValueChange={newValue => setMediclaim(newValue)}
                            value={mediclaim}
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
                        <RNText>
                            {stringText.underPIP}
                        </RNText>
                        <RadioButton.Group
                            onValueChange={newValue => setunderPerformance(newValue)}
                            value={underPerformance}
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
                        <RNText>
                            {stringText.UnderMetrnity}
                        </RNText>
                        <RadioButton.Group
                            onValueChange={newValue => setUnderMaternity(newValue)}
                            value={underMaternity}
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
                        <RNText>
                            {stringText.MediclaimNumber}
                        </RNText>
                        <RNText style={styles.infoField}>
                            JFXPK0163P
                        </RNText>
                        <RNText>
                            {stringText.TShirtSize}
                        </RNText>
                        <RNText style={styles.infoField}>
                            JFXPK0163P
                        </RNText>
                        <RNText>
                            {stringText.ReferredBy}
                        </RNText>
                        <RNText style={styles.infoField}>
                            JFXPK0163P
                        </RNText>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default EmployeeInfoView;