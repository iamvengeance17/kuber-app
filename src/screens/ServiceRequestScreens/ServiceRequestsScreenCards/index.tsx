import React, { useState } from 'react';
import ServiceRequestsView from './ServiceRequestsView';
import serviceResData from '../../../utils/constants/ServiceRequestsData.json';
import { navigationStringText } from '../../../utils/constants/navigationStringText';

export type Props = {
    navigation: any;
};

const ServiceRequestsScreenCards = (props: Props) => {
    const { navigation } = props;

    const GoToEditServiceRequests = (srData?: {}) => {
        navigation.navigate(navigationStringText.EditServiceRequests, { srData: srData });
    };
    const GoToAddServiceRequests = () => {
        navigation.navigate(navigationStringText.EditServiceRequests);
    };

    const [serviceData, setServiceData] = useState(serviceResData.data.data);
    const [queryStr, setQueryStr] = useState<string>('');
    const [statusCode, setStatusCode] = useState<number>(-1);
    const [priorityCode, setPriorityCode] = useState<number>(-1);

    const searchByQuery = (query: string, status: number, priority: number) => {
        const filteredData = serviceResData.data.data.filter((item) => {
            const matchesQuery =
                query.length==0 ||
                item.department.dept_name
                    .toLowerCase()
                    .includes(query.toLowerCase()) ||
                item.title.toLowerCase().includes(query.toLowerCase());

            const matchesStatus =
                status === -1 || item.status === status;
            const matchesPriority =
                priority === -1 || item.priority === priority;

            return matchesQuery && matchesStatus && matchesPriority;
        });

        setServiceData(filteredData);
    };

    

    const handelOnChange = (searchStr: string) => {
        setQueryStr(searchStr);
        searchByQuery(searchStr, Number(statusCode), Number(priorityCode));
    };

    const handelOnChangeStatus = (statusStr: number) => {
        setStatusCode(statusStr);
        searchByQuery(queryStr, Number(statusStr), Number(priorityCode));
    };

    const handelOnChangePriority = (priorityStr: number) => {
        setPriorityCode(priorityStr);
        searchByQuery(queryStr, Number(statusCode), Number(priorityStr));
    };

    return (
        <ServiceRequestsView
            GoToEditServiceRequests={GoToEditServiceRequests}
            GoToAddServiceRequests={GoToAddServiceRequests}
            serviceData={serviceData}
            setQueryStr={setQueryStr}
            queryStr={queryStr}
            handelOnChange={handelOnChange}
            searchByQuery={searchByQuery}
            handelOnChangeStatus={handelOnChangeStatus}
            handelOnChangePriority={handelOnChangePriority}
        />
    );
};

export default ServiceRequestsScreenCards;
