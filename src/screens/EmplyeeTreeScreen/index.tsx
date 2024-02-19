import React, { useEffect, useState } from 'react';
import EmployeeTreeView from './EmployeeTreeView';

export type Props = {
    navigation: any
}

const EmplyeeTreeScreen = (props: Props) => {
    const { navigation } = props;

    const GoToEditServiceRequests = () => {
        navigation.navigate('Edit Service Requests');
    };

    return (
        <EmployeeTreeView
        GoToEditServiceRequests={GoToEditServiceRequests}
        />
    );
};

export default EmplyeeTreeScreen;
