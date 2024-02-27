import React, { useEffect, useState } from 'react';
import EditServiceRequestsView from './EditServiceRequestsView';
import ServiceData from '../../utils/constants/ServiceRequestsData.json';
import { httpGet, httpPost } from '../../utils/http';
import { stringText } from '../../utils/constants/stringsText';
import { useDispatch, useSelector } from "react-redux";
import { fetchDepartment, userDepartment } from '../../services/slice/deparmentSlice';
import { fetchRequest, userRequest } from '../../services/slice/requestSlice';

export type Props = {
    navigation: any;
    route: any;
};

export type departmentType = {
    id: string | number;
    dept_name: string;
    dept_code: string;
};
export type departmentDropDownType = { label: string; value: departmentType };

export type requestType = { id: number; title: string };
export type requestDropDownType = {
    label: string;
    value: requestType;
};

export type priorityType = {
    label: string;
    value: any;
};

export type currentStatusType = {
    label: string;
    value: any;
};

export type ServiceDataTypes = {
    id: number | null;
    id_department: number | null;
    title: string;
    description: string;
    priority: number;
    status: number;
    project_group: string | null;
    id_issue_type: number;
    amount: number | null;
    file_paths: string[] | null;
    created_at: string; // Date string in ISO 8601 format
    created_by: number;
    srId: string;
    dueBy: string;
    issues: {
        id: number;
        title: string;
    };
    department: {
        id: number;
        dept_code: string;
        dept_name: string;
    };
    employeeId: string;
    employeeName: string;
    comments: any[]; // You can replace `any[]` with a specific type if you have one
    leaveDates: {
        id_employee: number;
        leave_start_date: string; // Date string in ISO 8601 format
        leave_end_date: string; // Date string in ISO 8601 format
    };
    leaveFor: number;
    userId: number;
};

const priorityData = [
    { label: 'Low', value: '1' },
    { label: 'Normal', value: '2' },
    { label: 'High', value: '3' },
    { label: 'Urgent', value: '4' },
    { label: 'Immediate', value: '5' }
];

const statusData = [
    { label: 'Open', value: '1' },
    { label: 'Close', value: '2' }
];

const EditServiceRequests = (props: Props) => {

    const dispatch = useDispatch()
    const { isLoading, error, departmentListData } = useSelector(userDepartment)
    const { isRequestLoading, err, requestList } = useSelector(userRequest)

    const { navigation, route } = props;
    const { srData } = route.params;
    const [fetching, setFetching] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);
    const [serviceData, setServiceData] = useState<ServiceDataTypes>({
        id: null,
        id_department: null,
        title: '',
        description: '',
        priority: 0,
        status: 0,
        project_group: '',
        id_issue_type: 0,
        amount: null,
        file_paths: null,
        created_at: '',
        created_by: 0,
        srId: '',
        dueBy: '',
        issues: {
            id: 0,
            title: ''
        },
        department: {
            id: 0,
            dept_code: '',
            dept_name: ''
        },
        employeeId: '',
        employeeName: '',
        comments: [],
        leaveDates: {
            id_employee: 0,
            leave_start_date: '',
            leave_end_date: ''
        },
        leaveFor: 0,
        userId: 0
    });
    const [departmentData, setDepartmentData] = useState<departmentType[]>([]);
    const [requestTypeData, setRequestTypeData] = useState<requestType[]>([]);

    const [department, setDepartment] = useState<departmentDropDownType>({
        label: serviceData.department.dept_name,
        value: serviceData.department
    });
    const [requestType, setRequestType] = useState<requestDropDownType>(
        {
            label: serviceData.issues.title,
            value: serviceData.issues
        }
    );

    const [priority, setPriority] = useState<priorityType>({
        label: '',
        value: serviceData.priority
    });

    const [currentStatus, setCurrentStatus] = useState<currentStatusType>({
        label: '',
        value: serviceData.priority
    });

    const buttons = ['Self', 'DRs'];
    const [selectedIndex, setSelectedIndex] = useState(0);

    const [startDateOpen, setStartDateOpen] = useState<boolean>(false);
    const [endDateOpen, setEndDateOpen] = useState<boolean>(false);
    const [startDate, setStartDate] = useState<Date>(new Date());
    const [endDate, setEndDate] = useState<Date>(new Date());

    const [isAddCommentOpen, setIsAddCommentOpen] = useState<boolean>(false);
    const [comment, setComment] = useState('');

    const DeparmentDropDownData = departmentData.map(
        (item: departmentType) => ({
            label: item.dept_name,
            value: item
        })
    );

    const requestTypeDataFromDB = requestTypeData?.map((item: requestType) => ({
        label: item.title,
        value: item
    }));

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    useEffect(() => {
        setDepartment({
            label: serviceData.department.dept_name,
            value: serviceData.department
        });
        setRequestType({
            label: serviceData.issues.title,
            value: serviceData.issues
        });
    }, [serviceData.id]);

    useEffect(() => {
        if (departmentListData) {
            console.log("departmentListData",departmentListData);
            setDepartmentData(departmentListData);
            // if (srData) {
            //     getDepartmentById(srData?.department.id);
            // } else {
                
            //     getDepartmentById(departmentListData[0]?.id);
            // }
            setFetching(isLoading);
        }
        if (error) {
            errorHandlerClicked(true, error?.message)
        }

        setFetching(isLoading)

    }, [departmentListData])

    

    // useEffect(()=>{
    //     if (requestList) {
    //         const requestTypeByID = requestList;
    //         setRequestTypeData(requestTypeByID);
    //         setFetching(isRequestLoading);
    //     }
    //     if (err) {
    //         errorHandlerClicked(true,err?.message)
    //     }

    //     setFetching(isRequestLoading)

    // },[isRequestLoading,requestList,err])

    useEffect(()=>{
        getDepartmentById(srData?.department.id);
    },[department])

    useEffect(() => {

        if (srData) {
            setServiceData(srData);
            setDepartment(srData?.department.id);            
        }
        dispatch(fetchDepartment(`/department`) as any)
        // httpGet(`/department`)
        //     .then((response: any) => {
        //         const departments = JSON.parse(response)?.data;
        //         setDepartmentData(departments);
        //         if (srData) {
        //             getDepartmentById(srData.department.id);
        //         } else {
        //             getDepartmentById(departments[0].id);
        //         }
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
    }, []);


    const getDepartmentById = (departmentId: string | number) => {
        // dispatch(fetchRequest(`/type?dept_id=${departmentId}`)as any)
        httpGet(`/type?dept_id=${departmentId}`)
            .then((response: any) => {
                const requestTypeByID = JSON.parse(response)?.data;
                setRequestTypeData(requestTypeByID);
                setFetching(false);
            })
            .catch((err) => {
                setFetching(false);
                if (
                    err?.response?.data?.message !== undefined &&
                    err?.response?.data?.message !== null &&
                    err?.response?.data?.message !== ''
                ) {
                    errorHandlerClicked(true, err?.response?.data?.message);
                } else {
                    errorHandlerClicked(
                        true,
                        `${stringText.SomethingWentwrong}`
                    );
                }
            });
    };


    useEffect(() => {
        searchByticketID(srData?.srId);
    }, [srData && srData?.srId]);

    const searchByticketID = (ticketID: any) => {
        for (const obj of ServiceData.data.data) {
            if (obj.srId === ticketID) {
                return setServiceData(obj);
            }
        }
        return null;
    };

    const handelUpdateServiceData = (
        name: string,
        value: string | number | object
    ) => {
        setServiceData({ ...serviceData, [name]: value });
        // console.log(name,value);
    };

    function timeAgo(date: Date): string {
        const currentDate = new Date();
        const millisecondsDiff = currentDate.getTime() - date.getTime();
        const secondsDiff = millisecondsDiff / 1000;
        const minutesDiff = secondsDiff / 60;
        const hoursDiff = minutesDiff / 60;
        const daysDiff = hoursDiff / 24;
        const weeksDiff = daysDiff / 7;
        const monthsDiff =
            currentDate.getMonth() -
            date.getMonth() +
            12 * (currentDate.getFullYear() - date.getFullYear());
        const yearsDiff = currentDate.getFullYear() - date.getFullYear();

        if (yearsDiff > 1) {
            return `${yearsDiff} years ago`;
        } else if (monthsDiff >= 12) {
            return '1 year ago';
        } else if (monthsDiff >= 1) {
            return `${monthsDiff} ${monthsDiff === 1 ? 'month' : 'months'} ago`;
        } else if (weeksDiff >= 1) {
            return `${Math.floor(weeksDiff)} ${Math.floor(weeksDiff) === 1 ? 'week' : 'weeks'
                } ago`;
        } else if (daysDiff >= 1) {
            return `${Math.floor(daysDiff)} ${Math.floor(daysDiff) === 1 ? 'day' : 'days'
                } ago`;
        } else if (hoursDiff >= 1) {
            return `${Math.floor(hoursDiff)} ${Math.floor(hoursDiff) === 1 ? 'hour' : 'hours'
                } ago`;
        } else if (minutesDiff >= 1) {
            return `${Math.floor(minutesDiff)} ${Math.floor(minutesDiff) === 1 ? 'minute' : 'minutes'
                } ago`;
        } else {
            return 'Just now';
        }
    }

    return (
        <EditServiceRequestsView
            navigation={navigation}
            setServiceData={setServiceData}
            getDepartmentById={getDepartmentById}
            DeparmentDropDownData={DeparmentDropDownData}
            requestTypeDataFromDB={requestTypeDataFromDB}
            requestTypeData={requestTypeData}
            departmentData={departmentListData}
            serviceData={serviceData}
            handelUpdateServiceData={handelUpdateServiceData}
            timeAgo={timeAgo}
            department={department}
            setDepartment={setDepartment}
            requestType={requestType}
            setRequestType={setRequestType}
            priority={priority}
            priorityData={priorityData}
            setPriority={setPriority}
            currentStatus={currentStatus}
            setCurrentStatus={setCurrentStatus}
            buttons={buttons}
            selectedIndex={selectedIndex}
            setSelectedIndex={setSelectedIndex}
            startDateOpen={startDateOpen}
            setStartDateOpen={setStartDateOpen}
            endDateOpen={endDateOpen}
            setEndDateOpen={setEndDateOpen}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            statusData={statusData}
            isAddCommentOpen={isAddCommentOpen}
            setIsAddCommentOpen={setIsAddCommentOpen}
            comment={comment}
            setComment={setComment}
        />
    );
};

export default EditServiceRequests;
