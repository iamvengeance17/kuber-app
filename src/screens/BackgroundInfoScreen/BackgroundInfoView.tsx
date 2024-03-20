import React, { Ref, useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    View
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Spinner from '../../component/Loader';
import ErrorHandlerPopup from '../../component/ErrorHandlerPopup';
import RNText from '../../component/RNText';
import { styles } from './styles';
import { color } from '../../utils/constants/color';
import { Dropdown } from "react-native-element-dropdown";

type Props = {
    data: any;
    fetching: boolean;
    errorHandlerVisibility: boolean;
    errorHandlerMessage: string;
    errorHandlerClicked: (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => void;
    qualificationSet: any,
    qualificationSkill: any
};

// const graduateData = [
//     { label: 'YES', value: '1' },
//     { label: 'NO', value: '2' }
// ];

const BackgroundInfoView: React.FC<Props> = ({
    data,
    fetching,
    errorHandlerVisibility,
    errorHandlerMessage,
    errorHandlerClicked,
    qualificationSet,
    qualificationSkill
}) => {

    const [degree, setDegree] = useState('')
    const [graduate, setGraduated] = useState('')

    return (
        <SafeAreaView>
            <ScrollView>
                <View style={styles.mainContainer}>
                    {
                        data?.educationalInfo?.map((data: any, index: any) => (
                            <View key={index} style={styles.cardContainer}>
                                <RNText style={styles.cardTitle}>
                                    {qualificationSet[qualificationSet.findIndex((set: any) => set.id === data.id_qualification_set)]?.qualification}
                                </RNText>

                                <View style={{ rowGap: 5 }}>
                                <RNText style={styles.lebelStyle}>Qualification Or Skillset</RNText>
                                <Dropdown
                                    style={styles.dropdown}
                                    placeholderStyle={styles.placeholderStyle}
                                    selectedTextStyle={styles.selectedTextStyle}
                                    iconStyle={styles.iconStyle}
                                    data={qualificationSkill?.map((data: any) => ({ label: data.qualification_skill_name, value: data.qualification_skill_name }))}
                                    disable={true}
                                    maxHeight={300}
                                    labelField="label"
                                    valueField="value"
                                    placeholder={'Select item'}
                                    value={{ label: qualificationSkill[qualificationSkill?.findIndex((set: any) => set.id === data.skill_name)]?.qualification_skill_name, value: qualificationSkill[qualificationSkill?.findIndex((set: any) => set.id === data.skill_name)]?.qualification_skill_name }}
                                    onChange={data => {
                                        setDegree(data.value);
                                    }}
                                />
                                </View>

                                <View style={{ rowGap: 5 }}>
                                    <RNText style={styles.lebelStyle}>Graduated</RNText>
                                    <Dropdown
                                        style={styles.dropdown}
                                        placeholderStyle={styles.placeholderStyle}
                                        selectedTextStyle={styles.selectedTextStyle}
                                        iconStyle={styles.iconStyle}
                                        disable={true}
                                        data={[{ label: data.graduated, value: data.graduated }]}
                                        maxHeight={300}
                                        labelField="label"
                                        valueField="value"
                                        placeholder={'Select item'}
                                        value={data.graduated}
                                        onChange={item => {
                                            setGraduated(item.value);
                                        }}
                                    />
                                </View>

                                <View style={{ rowGap: 5 }}>
                                    <RNText style={styles.lebelStyle}>Passing Year</RNText>
                                    <RNText style={styles.infoField}>
                                        {data.year}
                                    </RNText>
                                </View>

                                <View style={{ rowGap: 5 }}>
                                    <RNText style={styles.lebelStyle}>College/University</RNText>
                                    <RNText style={styles.infoField}>
                                        {data.degree}
                                    </RNText>
                                </View>

                                <View style={{ rowGap: 5 }}>
                                    <RNText style={styles.lebelStyle}>Branch/Subject</RNText>
                                    <RNText style={styles.infoField}>
                                        {data.course_of_study}
                                    </RNText>
                                </View>

                                <View style={{ rowGap: 5 }}>
                                    <RNText style={styles.lebelStyle}>Percentage/CGPA</RNText>
                                    <RNText style={styles.infoField}>
                                        {data.percentage}
                                    </RNText>
                                </View>

                            </View>
                        ))
                    }
                    <Spinner animating={fetching} />
                    <ErrorHandlerPopup
                        visible={errorHandlerVisibility}
                        errorHandlerMessage={errorHandlerMessage}
                        errorHandlerClicked={errorHandlerClicked}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default BackgroundInfoView;
