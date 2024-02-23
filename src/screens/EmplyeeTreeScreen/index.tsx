import React, { useEffect, useState } from 'react';
import EmployeeTreeView from './EmployeeTreeView';
import { navigationStringText } from '../../utils/constants/navigationStringText';

export type Props = {
    navigation: any
}

const EmplyeeTreeScreen = (props: Props) => {
    const { navigation } = props;

    const GoToLeavesScreen = (userId:string,name:string) => {
        navigation.navigate(navigationStringText.LeavesDetails,{userId:userId,name:name});
    };

    return (
        <EmployeeTreeView
        GoToLeavesScreen={GoToLeavesScreen}
        />
    );
};

export default EmplyeeTreeScreen;
