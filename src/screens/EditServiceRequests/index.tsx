import React, { useEffect, useState } from 'react';
import EditServiceRequestsView from './EditServiceRequestsView';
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

    function timeAgo(date: Date): string {
      const currentDate = new Date();
      const millisecondsDiff = currentDate.getTime() - date.getTime();
      const secondsDiff = millisecondsDiff / 1000;
      const minutesDiff = secondsDiff / 60;
      const hoursDiff = minutesDiff / 60;
      const daysDiff = hoursDiff / 24;
      const weeksDiff = daysDiff / 7;
      const monthsDiff = currentDate.getMonth() - date.getMonth() + (12 * (currentDate.getFullYear() - date.getFullYear()));
      const yearsDiff = currentDate.getFullYear() - date.getFullYear();
  
      if (yearsDiff > 1) {
          return `${yearsDiff} years ago`;
      } else if (monthsDiff >= 12) {
          return "1 year ago";
      } else if (monthsDiff >= 1) {
          return `${monthsDiff} ${monthsDiff === 1 ? "month" : "months"} ago`;
      } else if (weeksDiff >= 1) {
          return `${Math.floor(weeksDiff)} ${Math.floor(weeksDiff) === 1 ? "week" : "weeks"} ago`;
      } else if (daysDiff >= 1) {
          return `${Math.floor(daysDiff)} ${Math.floor(daysDiff) === 1 ? "day" : "days"} ago`;
      } else if (hoursDiff >= 1) {
          return `${Math.floor(hoursDiff)} ${Math.floor(hoursDiff) === 1 ? "hour" : "hours"} ago`;
      } else if (minutesDiff >= 1) {
          return `${Math.floor(minutesDiff)} ${Math.floor(minutesDiff) === 1 ? "minute" : "minutes"} ago`;
      } else {
          return "Just now";
      }
  }
  
  // Example usage:
  // const pastDate = new Date("2023-01-15T12:00:00Z");
  // console.log(timeAgo(pastDate)); // Output: 1 year ago
  
    
    
    return (
        <EditServiceRequestsView serviceData={serviceData} handelUpdateServiceData={handelUpdateServiceData} timeAgo={timeAgo} />
    );
};

export default EditServiceRequests;
