import React, { useEffect, useState } from 'react';
import EditServiceRequestsView from './EditServiceRequestsView copy';
import ServiceData from "../../utils/constants/ServiceRequestsData.json";

export type Props = {
    navigation: any;
    route: any;
};

export type ServiceDataTypes= {
    id: number | null;
    id_department: number | null;
    title: string;
    description: string;
    priority: number;
    status: number;
    project_group: string;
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

const EditServiceRequests = (props: Props) => {
    const { navigation, route } = props;

    const { ticketID } = route.params;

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

    useEffect(() => {
        searchByticketID(ticketID);
    }, [ticketID]);

    const searchByticketID = (ticketID: any) => {
        // Iterate over the array
        for (const obj of ServiceData.data.data) {
          // Check if the current object's ID matches the desired ID
          if (obj.srId === ticketID) {
            // Return the matching object if found
            return  setServiceData(obj);; 
          }
        }
        // Return null if no matching object is found
        return null;
    };
    
    

    const handelUpdateServiceData = (name: string, value: string | number | object) => {
        setServiceData({...serviceData, [name]: value});
        // console.log(name,value);
        
    };
    
    
    return (
        <EditServiceRequestsView serviceData={serviceData} handelUpdateServiceData={handelUpdateServiceData} />
    );
};

export default EditServiceRequests;
