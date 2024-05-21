import React, { useEffect, useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    View,
    FlatList
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ErrorHandlerPopup from '../../component/ErrorHandlerPopup';
import RNText from '../../component/RNText';
import { styles } from './styles';
import { color } from '../../utils/constants/color';
import { stringText } from '../../utils/constants/stringsText';
import RNButton from '../../component/RNButton';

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
    const [selectedFieldIndex, setSelectedFieldIndex] = useState<number | null>(0);

    const handleFieldClick = (index: number) => {
        if (selectedFieldIndex === index) {
            setSelectedFieldIndex(null);
        } else {
            setSelectedFieldIndex(index);
        }
    };

    const renderItem = ({ item, index }: { item: any, index: number }) => {
        return (
            <View key={index} style={{ marginBottom: 15 }}>
                <RNButton
                    handleOnPress={() => handleFieldClick(index)}
                    style={[
                        styles.tableTopTitleTextWrapper,
                        {
                            borderBottomRightRadius: selectedFieldIndex === index ? 0 : 6,
                            borderBottomLeftRadius: selectedFieldIndex === index ? 0 : 6,
                        }
                    ]}
                    ActiveOpacity={0.9}
                >
                    <View style={styles.viewContainer}>
                        <RNText style={styles.cardTitle}>
                            {
                                qualificationSet[
                                    qualificationSet.findIndex(
                                        (set: any) =>
                                            set.id ===
                                            item.id_qualification_set
                                    )
                                ]?.qualification
                            }
                        </RNText>
                        <Ionicons
                            name={selectedFieldIndex === index ? 'chevron-up' : 'chevron-down'}
                            size={20}
                            color={color.BLACK}
                        />
                    </View>
                </RNButton>
                {selectedFieldIndex === index && (
                    <>
                        <View style={styles.seletedCard}>
                            <View style={styles.rowGap}>
                                <RNText
                                    style={styles.lebelStyle}
                                >
                                    {stringText.QualificationOrSkillset}
                                </RNText>
                                <RNText
                                    style={styles.infoField}
                                >
                                    {
                                        qualificationSkill[
                                            qualificationSkill?.findIndex(
                                                (set: any) =>
                                                    set.id ===
                                                    item.skill_name
                                            )
                                        ]
                                            ?.qualification_skill_name
                                    }
                                </RNText>
                            </View>

                            <View style={styles.rowGap}>
                                <RNText
                                    style={styles.lebelStyle}
                                >
                                    {stringText.Graduated}
                                </RNText>
                                <RNText
                                    style={styles.infoField}
                                >
                                    {item.graduated}
                                </RNText>
                            </View>

                            <View style={styles.rowGap}>
                                <RNText
                                    style={styles.lebelStyle}
                                >
                                    {stringText.PassingYear}
                                </RNText>
                                <RNText
                                    style={styles.infoField}
                                >
                                    {item.year}
                                </RNText>
                            </View>

                            <View style={styles.rowGap}>
                                <RNText
                                    style={styles.lebelStyle}
                                >
                                    {stringText.CollegeUniversity}
                                </RNText>
                                <RNText
                                    style={styles.infoField}
                                >
                                    {item.degree}
                                </RNText>
                            </View>

                            <View style={styles.rowGap}>
                                <RNText
                                    style={styles.lebelStyle}
                                >
                                    {stringText.BranchSubject}
                                </RNText>
                                <RNText
                                    style={styles.infoField}
                                >
                                    {item.course_of_study}
                                </RNText>
                            </View>

                            <View style={styles.rowGap}>
                                <RNText
                                    style={styles.lebelStyle}
                                >
                                    {stringText.PercentageCgpa}
                                </RNText>
                                <RNText
                                    style={[styles.infoField, { paddingLeft: 0 }]}
                                >   {item.percentage}
                                </RNText>
                            </View>
                        </View>
                    </>
                )}
            </View>
        );
    };

    return (
        <SafeAreaView>
            <ScrollView>
                <View style={styles.mainContainer}>
                    <FlatList
                        contentContainerStyle={{ paddingTop: 10, paddingBottom: 30 }}
                        data={data?.educationalInfo}
                        renderItem={renderItem}
                        keyExtractor={(item, index) => index.toString()}
                    />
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
