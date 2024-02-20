import React, { useEffect, useState } from 'react';
import ServiceRequestsView from './LeavesDetailsView';
import LeavesDetailsView from './LeavesDetailsView';

export type Props = {
    navigation: any
}

const LeavesDetailsScreen = (props: Props,route:any) => {
    const { navigation } = props;

    const GoToEditServiceRequests = () => {
        navigation.navigate('Edit Service Requests');
    };

    return (
        <LeavesDetailsView
        GoToEditServiceRequests={GoToEditServiceRequests}
        />
    );
};

export default LeavesDetailsScreen;
