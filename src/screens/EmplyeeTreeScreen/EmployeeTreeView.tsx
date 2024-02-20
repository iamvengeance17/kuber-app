import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    View,
    Image,
    TouchableOpacity
} from 'react-native';
import styles from './styles';
import DRsData from '../../utils/constants/DRsData.json';
import RNText from '../../component/RNText';
import { color } from '../../utils/constants/color';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

export type Props = {
    GoToLeavesScreen: (empId: string, name: string) => void;
};

const EmployeeTreeView = (props: Props) => {
    const { GoToLeavesScreen } = props;

    const EmployeeCard: React.FC<{
        isAdmin?: boolean;
        name: string;
        designation: string;
        empId: string;
        profile?: string;
        phone: string;
        email: string;
    }> = ({ isAdmin, name, designation, empId, profile, phone, email }) => {
        return (
            <TouchableOpacity
                activeOpacity={isAdmin ? 1 : 0.8}
                onPress={() => !isAdmin ? GoToLeavesScreen(empId.toString(),name)
                 : ''}
                style={{ position: 'relative', zIndex: 1 }}
            >
                <View style={styles.empCardWrapper}>
                    <View style={styles.proileImgWrapper}>
                        {profile && (
                            <Image
                                source={{ uri: profile }}
                                style={styles.proileImg}
                            />
                        )}
                    </View>
                    <View style={{ gap: 6 }}>
                        <RNText style={styles.nameText}>{name}</RNText>
                        <RNText style={styles.designationText}>
                            Emp ID: {empId}
                        </RNText>
                        <RNText style={styles.designationText}>
                            {designation}
                        </RNText>
                        <View style={styles.iconDetailsWrapper}>
                            <FontAwesome
                                name="phone"
                                size={16}
                                color={color.BLACK + 60}
                            />
                            <RNText style={styles.designationText}>
                                {phone}
                            </RNText>
                        </View>
                        <View style={styles.iconDetailsWrapper}>
                            <MaterialCommunityIcons
                                name="email"
                                size={16}
                                color={color.BLACK + 60}
                            />
                            <RNText style={styles.designationText}>
                                {email}
                            </RNText>
                        </View>
                    </View>
                </View>
                {isAdmin && Number(empId) < 10 ? (
                    <View style={styles.bottomLine}></View>
                ) : (
                    !isAdmin && <View style={styles.leftLine}></View>
                )}
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.mainView}>
            <ScrollView contentContainerStyle={styles.scrollWrapper}>
                <EmployeeCard
                    phone={DRsData.data.managerDetails.phone}
                    email={DRsData.data.managerDetails.email}
                    designation={DRsData.data.managerDetails.designation}
                    name={DRsData.data.managerDetails.employeeName}
                    empId={DRsData.data.managerDetails.employeeId}
                    profile={DRsData.data.managerDetails.imagePath}
                    isAdmin={true}
                />
                <EmployeeCard
                    phone={DRsData.data.userDetails.phone}
                    email={DRsData.data.userDetails.email}
                    designation={DRsData.data.userDetails.designation}
                    name={DRsData.data.userDetails.employeeName}
                    empId={DRsData.data.userDetails.employeeId}
                    profile={DRsData.data.userDetails.imagePath}
                    isAdmin={true}
                />
                <View style={styles.treeWrapper}>
                    <View style={styles.treeView}></View>
                    <View style={styles.cardsWrapper}>
                        {DRsData.data.DRs.map((data, index) => (
                            <EmployeeCard
                                phone={data.phone}
                                email={data.email}
                                key={data.userId}
                                designation={data.designation}
                                name={data.employeeName}
                                empId={data.employeeId}
                                profile={data.imagePath}
                                isAdmin={false}
                            />
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default EmployeeTreeView;
