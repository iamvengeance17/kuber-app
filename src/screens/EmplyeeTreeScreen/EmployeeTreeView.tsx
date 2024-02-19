import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    View,
    TouchableOpacity,
    Image
} from 'react-native';
import styles from './styles';
import DRsData from '../../utils/constants/DRsData.json';
import RNText from '../../component/RNText';

export type Props = {
    GoToEditServiceRequests: () => void;
};

const EmployeeTreeView = (props: Props) => {
    const { GoToEditServiceRequests } = props;

    const EmployeeCard: React.FC<{
        isAdmin?: boolean;
        name: string;
        designation: string;
        empId?: string;
        profile?: string;
    }> = ({ isAdmin, name, designation, empId, profile }) => {
        return (
            <View style={{ position: 'relative',zIndex:1 }}>
                <View style={styles.empCardWrapper}>
                    <View style={styles.proileImgWrapper}>
                        {profile && (
                            <Image
                                source={{ uri: profile }}
                                style={styles.proileImg}
                            />
                        )}
                    </View>
                    <View>
                        <RNText style={styles.nameText}>{name}</RNText>
                        {isAdmin && (
                            <RNText style={styles.designationText}>
                                Emp ID: {empId}
                            </RNText>
                        )}
                        <RNText style={styles.designationText}>
                            {designation}
                        </RNText>
                    </View>
                </View>
                {isAdmin && Number(empId) < 10 ? (
                    <View style={styles.bottomLine}></View>
                ) : (
                    !isAdmin && <View style={styles.leftLine}></View>
                )}
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.mainView}>
            <ScrollView contentContainerStyle={styles.scrollWrapper}>
                <EmployeeCard
                    designation={DRsData.data.managerDetails.designation}
                    name={DRsData.data.managerDetails.employeeName}
                    empId={DRsData.data.managerDetails.employeeId}
                    profile={DRsData.data.managerDetails.imagePath}
                    isAdmin={true}
                />
                <EmployeeCard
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
