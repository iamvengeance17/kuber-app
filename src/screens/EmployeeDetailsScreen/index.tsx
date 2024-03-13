import React, { useEffect, useState } from 'react';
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
    userEmployeeData
} from '../../services/slice/employeeById';
import DRListCard from './DRListCard';
import ManegerCard from './ManegerCard';

type EmployeeDetailsScreenProps = {
    navigation: any;
    route: any;
};

const EmployeeDetailsScreen: React.FC<EmployeeDetailsScreenProps> = ({
    navigation,
    route
}) => {
    const dispatch = useDispatch();

    const { isLoading, error, employeeData } = useSelector(userEmployeeData);

    const [empData, setEmpData] = useState<any>(null);
    useEffect(() => {
        dispatch(fetchUserEmployeeData(route.params.empId) as any);
    }, [route.params.empId]);

    useEffect(() => {
        if (employeeData) {
            setEmpData(employeeData);
        }
    }, [employeeData]);
    return (
        <SafeAreaView>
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
                        <ManegerCard navigation={navigation} manegerData={empData?.DRSEmployees?.managerDetails} />
                    )}
                    {empData?.DRSEmployees?.DRs?.length > 0 && (
                        <DRListCard empData={empData} />
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default EmployeeDetailsScreen;
