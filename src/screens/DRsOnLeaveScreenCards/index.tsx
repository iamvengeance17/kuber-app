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
    const [month, setMonth] = useState<string>('');

    const [searchText,setSearchText] = useState<string>('')
    
    const [fetching, setFetching] = useState<boolean>(false);
    const [actionPopupVisibility, setActionPopupVisibility] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);
    const [leaveData,setLeaveData] = useState<any>('');



    const actionButtonClicked = (isVisible: boolean) => {
        setActionPopupVisibility(!isVisible);
    };


    useEffect(() => {
        fetchData(); 
    });

    const fetchData = () => {
        const status = 1;
        const tID = 592;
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
            status={status}
            month={month}
            isVisible={actionPopupVisibility}
            actionButtonClicked={actionButtonClicked}
            navigation={navigation}
            setActionPopupVisibility={setActionPopupVisibility} 
            leavdata={leaveData}
        />
    );
};

export default DRsOnLeaveScreenCards;
