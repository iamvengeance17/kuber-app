import React, { useEffect, useState } from 'react';
import ServiceRequestsView from './ServiceRequestsView';
import serviceResData from '../../../utils/constants/ServiceRequestsData.json';
import { navigationStringText } from '../../../utils/constants/navigationStringText';
import { httpGet } from '../../../utils/http';
import { stringText } from '../../../utils/constants/stringsText';
import apiConstant from '../../../utils/constants/apiConstant';
import { useDispatch,useSelector } from "react-redux";
import { fetchUserServiceRequestData,userServiceRequestData } from '../../../services/slice/serviceRequestCardSlice';

export type Props = {
    navigation: any;
};

const ServiceRequestsScreenCards = (props: Props) => {

    const dispatch = useDispatch()
    const {isLoading,error,serviceRequestData}= useSelector(userServiceRequestData)
    
    const { navigation } = props;
    const GoToEditServiceRequests = (srData?: {}) => {
        navigation.navigate(navigationStringText.EditServiceRequests, { srData: srData });
    };

    const GoToAddServiceRequests = () => {
        navigation.navigate(navigationStringText.EditServiceRequests);
    };

    const [fetching, setFetching] = useState<boolean>(false);
    const [serviceData, setServiceData] = useState([]);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);
    const [dateArray, setDateArray] = useState<Date>(new Date());

    // Filter States
    const [queryStr, setQueryStr] = useState<string>('');
    const [statusCode, setStatusCode] = useState<number>(-1);
    const [priorityCode, setPriorityCode] = useState<number>(-1);



    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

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

    useEffect(()=>{
        if (error) {
            errorHandlerClicked(true,error?.message)
        };
        if (serviceRequestData) {
            const srData =serviceRequestData?.data;
            setServiceData(srData)
            setFetching(isLoading);
        };
    },[isLoading,serviceRequestData,error])

    useEffect(() => {
        setFetching(true);
        if (dateArray !== undefined) {
            dispatch(fetchUserServiceRequestData(apiConstant.SERVICEREQUESTCARD) as any)
            // httpGet(apiConstant.SERVICEREQUESTCARD)
            //     .then((response: any) => {
            //         const srData =
            //             JSON.parse(response)?.data?.data;
            //         setServiceData(srData)
            //         setFetching(false);
            //     })
            //     .catch((err) => {
            //         setFetching(false);
            //         if (
            //             err?.response?.data?.message !== undefined &&
            //             err?.response?.data?.message !== null &&
            //             err?.response?.data?.message !== ''
            //         ) {
            //             errorHandlerClicked(true, err?.response?.data?.message);
            //         } else {
            //             errorHandlerClicked(
            //                 true,
            //                 `${stringText.SomethingWentwrong}`
            //             );
            //         }
            //     });
        }
    }, [dateArray]);

    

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
            fetching={fetching}
            setQueryStr={setQueryStr}
            queryStr={queryStr}
            handelOnChange={handelOnChange}
            searchByQuery={searchByQuery}
            handelOnChangeStatus={handelOnChangeStatus}
            handelOnChangePriority={handelOnChangePriority}
            errorHandlerVisibility={errorHandlerVisibility}
            errorHandlerMessage={errorHandlerMessage}
            errorHandlerClicked={errorHandlerClicked}
        />
    );
};

export default ServiceRequestsScreenCards;
