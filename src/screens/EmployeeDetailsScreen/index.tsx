import React, { useEffect, useRef, useState } from 'react';
import { SafeAreaView, ScrollView, TouchableOpacity, View } from 'react-native';
import RNText from '../../component/RNText';
import { color } from '../../utils/constants/color';
import { navigationStringText } from '../../utils/constants/navigationStringText';
import Entypo from 'react-native-vector-icons/Entypo';
import styles from './styles';
import ProfileCard from './ProfileCard';
import { useDispatch, useSelector } from 'react-redux';
import {
    fetchUserEmployeeData,
    removeEmployee,
    userEmployeeData
} from '../../services/slice/employeeById';
import DRListCard from './DRListCard';
import ManegerCard from './ManegerCard';
import RNActivityIndicator from '../../component/Loader';
import { useFocusEffect } from '@react-navigation/native';

type EmployeeDetailsScreenProps = {
    navigation: any;
    route: any;
};

const EmployeeDetailsScreen: React.FC<EmployeeDetailsScreenProps> = ({
    navigation,
    route
}) => {
    const dispatch = useDispatch();

    const scrollViewRef = useRef(null);

    const { isLoading, error, employeeData } = useSelector(userEmployeeData);

    const [empData, setEmpData] = useState<any>(null);
    const [empId, setEmpId] = useState(null);
    useEffect(() => {
        setEmpId(route.params.empId);
        return () => {
            dispatch(removeEmployee());
            setEmpData(null);
        };
    }, [route.params.empId]);

    const fetchEmpDetails = (empId: any) => {
        dispatch(fetchUserEmployeeData(empId) as any);
    };
    useEffect(() => {
        fetchEmpDetails(empId);
    }, [empId]);

    useEffect(() => {
        if (employeeData) {
            setEmpData(employeeData);
        }
    }, [employeeData]);

    console.log(empId);

    const handelSetId = (id: any) => {
        dispatch(removeEmployee());
        setEmpId(id);
    };

    useFocusEffect(() => {
        // Scroll to the top of the ScrollView when the screen comes into focus
        scrollViewRef.current?.scrollTo({ x: 0, y: 0, animated: true });
      });

    return (
        <SafeAreaView style={{flexGrow:1}}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                <View
                    style={{
                        backgroundColor: color.WHITE,
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingHorizontal: 16
                    }}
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
                            {navigationStringText.EmployeeDetails}
                        </RNText>
                    </View>
                </View>
                <View style={styles.container}>
                    <ProfileCard empData={empData} />
                    {empData?.DRSEmployees?.managerDetails?.employeeId && (
                        <ManegerCard
                            handelSetId={handelSetId}
                            navigation={navigation}
                            manegerData={empData?.DRSEmployees?.managerDetails}
                        />
                    )}
                    {empData?.DRSEmployees?.DRs?.length > 0 && (
                        <DRListCard
                            handelSetId={handelSetId}
                            empData={empData}
                        />
                    )}
                </View>
            </ScrollView>
            {isLoading &&
            <View style={styles.backdropLoader}></View>
            }
            <RNActivityIndicator animating={isLoading} />
        </SafeAreaView>
    );
};

export default EmployeeDetailsScreen;
