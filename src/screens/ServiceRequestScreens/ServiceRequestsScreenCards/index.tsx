import React, { useEffect, useState } from 'react';
import ServiceRequestsView from './ServiceRequestsView';
import { navigationStringText } from '../../../utils/constants/navigationStringText';
import { httpGet } from '../../../utils/http';
import { stringText } from '../../../utils/constants/stringsText';
import { ServiceDataTypes } from '../../EditServiceRequests';

export type Props = {
    navigation: any;
    route:{params:{refreshProp:boolean}}
};

const ServiceRequestsScreenCards = (props: Props) => {
    const { navigation,route } = props;
    const [fetching, setFetching] = useState<boolean>(false);
    const [serviceData, setServiceData] = useState<ServiceDataTypes[]>([]);
    const [filteredData, setFilteredData] = useState<ServiceDataTypes[]>([]);
    const [noDataFound, setNoDataFound] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] =
        useState<boolean>(false);
    const [dateArray, setDateArray] = useState<Date>(new Date());
    const [page, setPage] = useState(0);
    const [queryStr, setQueryStr] = useState<string>('');
    const [statusCode, setStatusCode] = useState<{ label: string; value: number }>({ label: '', value: -1 });
    const [priorityCode, setPriorityCode] = useState<{ label: string; value: number }>({ label: '', value: -1 });
    const [isRefreshing, setIsRefreshing] = useState(false);

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    const fetchData = (refresh = false) => {
        setFetching(true);
        
        const url = `/service-requests?page=${0}&pageSize=30`;
        httpGet(url)
            .then((response: any) => {
                const srData = JSON.parse(response)?.data?.data;
                const filteredData = srData.filter((item: any) => {
                    const createdAtDate = new Date(item.created_at);
                    return createdAtDate > new Date('2022-01-01T00:00:00Z');
                });

                if (refresh) {
                    setServiceData(filteredData);
                } else {
                    setServiceData(prevData => [...prevData, ...filteredData]);
                }
                setFetching(false);
                setIsRefreshing(false);
            })
            .catch((err) => {
                setFetching(false);
                setIsRefreshing(false);
                if (err?.response?.data?.message) {
                    errorHandlerClicked(true, err?.response?.data?.message);
                } else {
                    errorHandlerClicked(true, `${stringText.SomethingWentwrong}`);
                }
            });
    };

    useEffect(() => {
        fetchData();
    }, []);


    const searchByQuery = (query: string, status: number, priority: number) => {
        const filteredDB = serviceData.filter((item: any) => {
            const departmentName = item.department?.dept_name || '';
            const title = item.title || '';
            const matchesQuery =
                query.length === 0 ||
                departmentName.toLowerCase().includes(query.toLowerCase()) ||
                title.toLowerCase().includes(query.toLowerCase());
            const matchesStatus = status === -1 || item.status === status;
            const matchesPriority = priority === -1 || item.priority === priority;
            return matchesQuery && matchesStatus && matchesPriority;
        });

        setFilteredData(filteredDB);
        setNoDataFound(filteredDB.length === 0);
    };

    const handleRefresh = () => {
        setIsRefreshing(true);
        fetchData(true);
    };

    const handleLoadMore = () => {
        setPage(page + 1);
        fetchData();
    };

    const handelOnChange = (searchStr: string) => {
        setQueryStr(searchStr);
        searchByQuery(searchStr, Number(statusCode.value), Number(priorityCode.value));
    };

    const handelOnChangeStatus = (label: string, value: number) => {
        setStatusCode({ label, value });
        searchByQuery(queryStr, value, priorityCode.value);
    };

    const handelOnChangePriority = (label: string, value: number) => {
        setPriorityCode({ label, value });
        searchByQuery(queryStr, statusCode.value, value);
    };

    const GoToEditServiceRequests = (srId?: string) => {
        navigation.navigate(navigationStringText.EditServiceRequests, {
            srId: srId
        });
    };

    const GoToAddServiceRequests = () => {
        navigation.navigate(navigationStringText.EditServiceRequests);
    };




    return (
        <ServiceRequestsView
            serviceData={filteredData.length > 0 && !noDataFound ? filteredData : serviceData}
            fetching={fetching}
            noDataFound={noDataFound}
            statusCode={statusCode}
            priorityCode={priorityCode}
            queryStr={queryStr}
            handleRefresh={handleRefresh}
            isRefreshing={isRefreshing}
            GoToAddServiceRequests={GoToAddServiceRequests}
            GoToEditServiceRequests={GoToEditServiceRequests}
            handelOnScrollEnd={handleLoadMore}
            handelOnChange={handelOnChange}
            handelOnChangeStatus={handelOnChangeStatus}
            handelOnChangePriority={handelOnChangePriority}
            errorHandlerVisibility={errorHandlerVisibility}
            errorHandlerMessage={errorHandlerMessage}
            errorHandlerClicked={errorHandlerClicked}
        />
    );
};

export default ServiceRequestsScreenCards;
