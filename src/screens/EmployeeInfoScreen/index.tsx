import { useState,useEffect } from "react";
import { httpGet } from "../../utils/http";
import EmployeeInfoView from "./EmployeeInfoView";
import RNText from "../../component/RNText";
import { stringText } from "../../utils/constants/stringsText";




export type Props = {
    navigation: any
}

export type EmployeeInfoType =  {
    
}




const EmployeeInfoScreen = ()=>{

    const [fetching, setFetching] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);

    const [destination,setDestination] = useState('')


    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };


    useEffect(() => {
        setFetching(true)
        httpGet(`/users/designation`)
            .then((response: any) => {
                const destination = JSON.parse(response)?.data;
                console.log(destination)
                if (destination) {
                    setDestination(destination)
                }
                setFetching(false)
            }
            ).catch((err) => {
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
            })
    }, []);


    return(
        <RNText>Employee Screen</RNText>
    )
}
export default EmployeeInfoScreen;


