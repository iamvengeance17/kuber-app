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
import ErrorHandlerPopup from '../../component/ErrorHandlerPopup';
import RNText from '../../component/RNText';
import { styles } from './styles';
import { color } from '../../utils/constants/color';
import { Dropdown } from 'react-native-element-dropdown';

type Props = {
    data: any;
    fetching: boolean;
    errorHandlerVisibility: boolean;
    errorHandlerMessage: string;
    errorHandlerClicked: (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => void;
    qualificationSet: any;
    qualificationSkill: any;
};

const BackgroundInfoView: React.FC<Props> = ({
    data,
    fetching,
    errorHandlerVisibility,
    errorHandlerMessage,
    errorHandlerClicked,
    qualificationSet,
    qualificationSkill
}) => {
    const [degree, setDegree] = useState('');
    const [graduate, setGraduated] = useState('');
    const [selectedFieldIndex, setSelectedFieldIndex] = useState<number | null>(
        null
    );

    const handleFieldClick = (index: number) => {
        if (selectedFieldIndex === index) {
            setSelectedFieldIndex(null);
        } else {
            setSelectedFieldIndex(index);
        }
    };

    return (
        <SafeAreaView>
            <ScrollView>
                <View style={styles.mainContainer}>
                    {data?.educationalInfo?.map(
                        (eduData: any, index: number) => (
                            <View key={index}>
                                <TouchableOpacity
                                    onPress={() => handleFieldClick(index)}
                                    // style={styles.cardContainer}
                                    style={[
                                        styles.tableTopTitleTextWrapper,
                                        {
                                            backgroundColor: color.WHITE,
                                            borderRadius: 6,
                                            borderTopLeftRadius: 6,
                                            borderTopRightRadius: 6,
                                            elevation: 2
                                        }
                                    ]}
                                    activeOpacity={0.6}
                                >
                                    <RNText style={styles.cardTitle}>
                                        {
                                            qualificationSet[
                                                qualificationSet.findIndex(
                                                    (set: any) =>
                                                        set.id ===
                                                        eduData.id_qualification_set
                                                )
                                            ]?.qualification
                                        }
                                    </RNText>
                                    <Ionicons
                                        name={selectedFieldIndex !== null ? 'chevron-up' : 'chevron-down'}
                                        size={20}
                                        color={color.BLACK}
                                    />
                                </TouchableOpacity>
                                {selectedFieldIndex === index && (
                                    <>
                                        <View style={styles.seletedCard}>
                                            <View style={{ rowGap: 5 }}>
                                                <RNText
                                                    style={styles.lebelStyle}
                                                >
                                                    Qualification Or Skillset
                                                </RNText>
                                                <RNText
                                                    style={styles.infoField}
                                                >
                                                    {
                                                        qualificationSkill[
                                                            qualificationSkill?.findIndex(
                                                                (set: any) =>
                                                                    set.id ===
                                                                    eduData.skill_name
                                                            )
                                                        ]
                                                            ?.qualification_skill_name
                                                    }
                                                </RNText>
                                            </View>

                                            <View style={{ rowGap: 5 }}>
                                                <RNText
                                                    style={styles.lebelStyle}
                                                >
                                                    Graduated
                                                </RNText>
                                                <RNText
                                                    style={styles.infoField}
                                                >
                                                    {eduData.graduated}
                                                </RNText>
                                            </View>

                                            <View style={{ rowGap: 5 }}>
                                                <RNText
                                                    style={styles.lebelStyle}
                                                >
                                                    Passing Year
                                                </RNText>
                                                <RNText
                                                    style={styles.infoField}
                                                >
                                                    {eduData.year}
                                                </RNText>
                                            </View>

                                            <View style={{ rowGap: 5 }}>
                                                <RNText
                                                    style={styles.lebelStyle}
                                                >
                                                    College/University
                                                </RNText>
                                                <RNText
                                                    style={styles.infoField}
                                                >
                                                    {eduData.degree}
                                                </RNText>
                                            </View>

                                            <View style={{ rowGap: 5 }}>
                                                <RNText
                                                    style={styles.lebelStyle}
                                                >
                                                    Branch/Subject
                                                </RNText>
                                                <RNText
                                                    style={styles.infoField}
                                                >
                                                    {eduData.course_of_study}
                                                </RNText>
                                            </View>

                                            <View style={{ rowGap: 5 }}>
                                                <RNText
                                                    style={styles.lebelStyle}
                                                >
                                                    Percentage/CGPA
                                                </RNText>
                                                <RNText
                                                    style={styles.infoField}
                                                >
                                                    {eduData.percentage}
                                                </RNText>
                                            </View>
                                        </View>
                                    </>
                                )}
                            </View>
                        )
                    )}
                </View>
                <ErrorHandlerPopup
                    visible={errorHandlerVisibility}
                    errorHandlerMessage={errorHandlerMessage}
                    errorHandlerClicked={errorHandlerClicked}
                />
            </ScrollView>
        </SafeAreaView>
    );
};

export default BackgroundInfoView;
