import React, { useEffect, useState } from 'react';
import EmployeeTreeView from './EmployeeTreeView';

export type Props = {
    navigation: any
}

const EmplyeeTreeScreen = (props: Props) => {
    const { navigation } = props;

    const GoToLeavesScreen = (userId:string,name:string) => {
        navigation.navigate('Leaves Details',{userId:userId,name:name});
    };
    
    return (
        <EmployeeTreeView
        GoToLeavesScreen={GoToLeavesScreen}
        />
    );
};

export default EmplyeeTreeScreen;
