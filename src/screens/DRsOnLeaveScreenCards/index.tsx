import React, { useEffect, useState } from "react";
import DrsOnLeaveView from "./DRsOnLeaveView";
import { httpGet } from "../../utils/http";
import { stringText } from "../../utils/constants/stringsText";

export type Props = {
    navigation: any;
};

const DRsOnLeaveScreenCards = (props: Props) => {
    const { navigation } = props;

    const [status, setStatus] = useState<string>('');
    const [month, setMonth] = useState<{lable:any,value:any}>({lable:'',value:''});

    const [searchText,setSearchText] = useState<string>('')
    
    const [fetching, setFetching] = useState<boolean>(false);
    const [actionPopupVisibility, setActionPopupVisibility] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);
    const [leaveData,setLeaveData] = useState<any>('');

    const [monthDropDownData,setMonthDropDownData] =useState([])


    const actionButtonClicked = (isVisible: boolean) => {
        setActionPopupVisibility(!isVisible);
    };

    useEffect(() => {
        fetchMonth(); 
    });
    useEffect(() => {
        fetchData(); 
    },[]);

    const fetchMonth = () => {
        setFetching(true);
        httpGet('/leaves/leaveTimesheets')
        .then((response: any)=>{
            const data = JSON.parse(response)?.data
            const monthYear = data?.map((item: any) => {
                const startDate = new Date(item.start_date);
                const month = startDate.toLocaleString('default', { month: 'long' });
                const year = startDate.getFullYear();
                return { label: `${month} ${year}`, value: `${startDate.getMonth() + 1}` }; // Adjust the value according to your requirement
            });
            if (monthYear) {
                setMonthDropDownData(monthYear)
                setFetching(false);
            }
        })
        .catch((err: any) => {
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
    }

    const fetchData = () => {
        const status = 1;
        // const tID = 592;
        const tID= 
        setFetching(true);
        httpGet(`/leaves/underlings?status=${status}&tID=${tID}`)
            .then((response: any) => {
                const data = JSON.parse(response);               
                setLeaveData(data) 
                
            })
            .catch((err: any) => {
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


    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    return (
        <DrsOnLeaveView searchText={searchText} setSearchText={setSearchText}
            setStatus={setStatus}
            setMonth={setMonth}
            month={month}
            status={status}
            monthDropDownData={monthDropDownData}
            isVisible={actionPopupVisibility}
            actionButtonClicked={actionButtonClicked}
            navigation={navigation}
            setActionPopupVisibility={setActionPopupVisibility} 
            leavdata={leaveData}
        />
    );
};

export default DRsOnLeaveScreenCards;
