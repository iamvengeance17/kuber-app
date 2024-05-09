import React, { useState, useEffect } from 'react';
import { SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { httpGet } from '../../utils/http';
import { successToast } from '../../component/SuccessToast';
import { stringText } from '../../utils/constants/stringsText';
import DRsDetailsCard from './DRsDetailsCard';
import { color } from '../../utils/constants/color';
import RNText from '../../component/RNText';
import { navigationStringText } from '../../utils/constants/navigationStringText';
import styles from './styles';
import Entypo from 'react-native-vector-icons/Entypo';

type DRsDetailsScreenProps = {
    navigation: any;
    route: any;
};

const DRsDetailsScreen: React.FC<DRsDetailsScreenProps> = ({
    navigation,
    route
}) => {
    const [DRsData, setDRsData] = useState<any>();
    const [empId, setEmpId] = useState(route.params.userId);
    const [fetching, setFetching] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    useEffect(() => {
        setFetching(true);
        httpGet(`users/basic-info?userId=${empId}&isGlobal=true`)
            .then((response: any) => {
                const data = JSON.parse(response)?.data;
                if (data) {
                    setDRsData(data)
                    // console.log(data);
                }
                setFetching(false);
            })
            .catch((err) => {
                setFetching(false);
                errorHandlerClicked(true, err?.response?.data?.message || stringText.SomethingWentwrong);
                successToast(err?.response?.data?.message);
            });
    }, [empId]);

    const GoToLeavesScreen = (userId: string, name: string) => {
        navigation.navigate(navigationStringText.DRsLeaveDeatils, {
            userId: userId,
            name: name
        });
    };
    const GoToAttendanceDetails = (userId:string, name: string)=>{
        navigation.navigate(navigationStringText.AttendanceDetails,{
            userId:userId,
            name:name
        })
    }

    return (
        <SafeAreaView style={{ flex: 1 }}>
            {/* <View
                style={styles.headerContainer}
            >
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={{ marginVertical: 10, marginRight: 20 }}
                >
                    <Entypo
                        name="chevron-left"
                        color={color.DARK_BLUE}
                        size={24}
                    />
                </TouchableOpacity>
                <View style={{ flexDirection: 'row' }}>
                    <RNText style={styles.headerText}>
                        {navigationStringText.DRsLeaveDeatils}
                    </RNText>

                </View>
            </View> */}
            <ScrollView>
                <View style={styles.container}>
                    <DRsDetailsCard DRsData={DRsData} />
                    <TouchableOpacity
                        style={styles.Button}
                        activeOpacity={0.8}
                        onPress={() => {
                            GoToAttendanceDetails(route.params.userId.toString(), route.params.name);
                        }}
                    >
                        <RNText style={styles.buttonText}>
                            Attendance
                        </RNText>
                        <Entypo
                            name="chevron-right"
                            color={color.DARK_BLUE}
                            size={24}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.Button}
                        activeOpacity={0.8}
                    >
                        <RNText style={styles.buttonText}>
                            Timesheet
                        </RNText>
                        <Entypo
                            name="chevron-right"
                            color={color.DARK_BLUE}
                            size={24}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.Button}
                        activeOpacity={0.8}
                    >
                        <RNText style={styles.buttonText}>
                            RCA
                        </RNText>
                        <Entypo
                            name="chevron-right"
                            color={color.DARK_BLUE}
                            size={24}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.Button}
                        activeOpacity={0.8}
                        onPress={() => {
                            GoToLeavesScreen(route.params.userId.toString(), route.params.name);
                        }}
                    >
                        <RNText style={styles.buttonText}>
                            Leaves
                        </RNText>
                        <Entypo
                            name="chevron-right"
                            color={color.DARK_BLUE}
                            size={24}
                        />
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default DRsDetailsScreen;