import React, { useEffect, useState } from 'react';
import ServiceRequestsView from './LeavesDetailsView';
import LeavesDetailsView from './LeavesDetailsView';
import { navigationStringText } from '../../utils/constants/navigationStringText';

export type Props = {
    navigation: any;
};

const LeavesDetailsScreen = (props: Props, route: any) => {
    const { navigation } = props;

    const GoToEditServiceRequests = () => {
        navigation.navigate(navigationStringText.EditServiceRequests);
    };

    

    return (
        <LeavesDetailsView
            GoToEditServiceRequests={GoToEditServiceRequests}
        />
    );
};

export default LeavesDetailsScreen;
