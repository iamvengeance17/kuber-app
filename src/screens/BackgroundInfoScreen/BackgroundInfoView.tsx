import React, { Ref, useState } from 'react';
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
import BackgroundInfoCard from './BackgroundInfoCard';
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

const degreeData = [
    { label: 'GRADUATE SCHOOL LEVEL', value: '1' },
    { label: 'UNDERGRADUATE SCHOOL LEVEL', value: '2' },
    { label: 'HIGH SCHOOL LEVEL', value: '3' },
    { label: 'OTHER', value: '4' }
  ];

  const graduateData = [
    { label: 'YES', value: '1' },
    { label: 'NO', value: '2' }
  ];

const BackgroundInfoView: React.FC<Props> = ({
    data,
    fetching,
    errorHandlerVisibility,
    errorHandlerMessage,
    errorHandlerClicked,
    qualificationSet,
    qualificationSkill
}) => {
    const renderItem = ({ item }: { item: any }) => {

        console.log(qualificationSet, item);
        return (
            <BackgroundInfoCard data={item} />
        )
    }
    const [degree ,setDegree] = useState('')
    const [graduate ,setGraduated] = useState('')

    return (
        <SafeAreaView>
            <ScrollView>
                <View style={styles.mainContainer}>
                    <RNText style={{ fontSize: 20, fontWeight: '800', textAlign: "center", marginVertical: 10, color: color.ACCENT_BLUE }}>
                        Background Information
                    </RNText>
                    <View style={styles.cardContainer}>
                        <RNText>
                            Graduate school level
                        </RNText>
                            <Dropdown
                                style={styles.dropdown}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={degreeData}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={'Select item'}
                                value={degree}
                                onChange={item => {
                                    setDegree(item.value);
                                    
                                }}
                            />
                            <Dropdown
                                style={styles.dropdown}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={graduateData}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={'Select item'}
                                value={graduate}
                                onChange={item => {
                                    setGraduated(item.value);
                                    
                                }}
                            />
                            <RNText style={styles.infoField}>
                                2023-05-12
                            </RNText>
                            <RNText style={styles.infoField}>
                                College 
                            </RNText>
                            <RNText style={styles.infoField}>
                                Branch
                            </RNText>
                            <RNText style={styles.infoField}>
                                7.52
                            </RNText>
                        
                    </View>
                    <View style={styles.cardContainer}>
                        <RNText>
                            Undergraduate school level
                        </RNText>
                            <Dropdown
                                style={styles.dropdown}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={degreeData}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={'Select item'}
                                value={degree}
                                onChange={item => {
                                    setDegree(item.value);
                                    
                                }}
                            />
                            <Dropdown
                                style={styles.dropdown}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={graduateData}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={'Select item'}
                                value={graduate}
                                onChange={item => {
                                    setGraduated(item.value);
                                    
                                }}
                            />
                            <RNText style={styles.infoField}>
                                2023-05-12
                            </RNText>
                            <RNText style={styles.infoField}>
                                College 
                            </RNText>
                            <RNText style={styles.infoField}>
                                Branch
                            </RNText>
                            <RNText style={styles.infoField}>
                                7.52
                            </RNText>
                    </View>
                    <View style={styles.cardContainer}>
                        <RNText>
                            High school level
                        </RNText>
                        <Dropdown
                                style={styles.dropdown}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={degreeData}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={'Select item'}
                                value={degree}
                                onChange={item => {
                                    setDegree(item.value);
                                    
                                }}
                            />
                            <Dropdown
                                style={styles.dropdown}
                                placeholderStyle={styles.placeholderStyle}
                                selectedTextStyle={styles.selectedTextStyle}
                                iconStyle={styles.iconStyle}
                                data={graduateData}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder={'Select item'}
                                value={graduate}
                                onChange={item => {
                                    setGraduated(item.value);
                                    
                                }}
                            />
                            <RNText style={styles.infoField}>
                                2023-05-12
                            </RNText>
                            <RNText style={styles.infoField}>
                                College 
                            </RNText>
                            <RNText style={styles.infoField}>
                                Branch
                            </RNText>
                            <RNText style={styles.infoField}>
                                7.52
                            </RNText>
                    </View>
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
