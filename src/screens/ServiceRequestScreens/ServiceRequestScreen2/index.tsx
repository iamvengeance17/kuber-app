import React, { useEffect, useState } from 'react';
import { stringText } from '../../../utils/constants/stringsText';
import ServiceRequestsView from './ServiceRequestsView';
import { httpGet } from '../../../utils/http';

export type Props = {
    navigation: any
}

const ServiceRequestsScreen2 = (props: Props) => {
    const { navigation } = props;

    const [fetching, setFetching] = useState<boolean>(false);
    const [dataServiceRequests, setDataServiceRequests] = useState<Array<any>>([]);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] =
        useState<boolean>(false);

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    const GoToEditServiceRequests = () => {
        navigation.navigate('Edit Service Requests');
    };

    return (
        <ServiceRequestsView
        GoToEditServiceRequests={GoToEditServiceRequests}
        />
    );
};

export default ServiceRequestsScreen2;
