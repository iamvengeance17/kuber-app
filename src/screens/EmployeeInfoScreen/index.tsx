import { useState, useEffect } from "react";
import { httpGet } from "../../utils/http";
import EmployeeInfoView from "./EmployeeInfoView";
import RNText from "../../component/RNText";
import { stringText } from "../../utils/constants/stringsText";
import Navigation from "../../navigation/Navigation";




export type Props = {
    navigation: any
}

export type EmployeeInfoType = {
    designation:any
    designationBand:any
    manager:any 
    agreement:any 
    employeeInfo:any
}

const EmployeeInfoScreen = () => {

    const [fetching, setFetching] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);

    const [designation, setDesignation] = useState<[]>()
    const [designationBand, setDesignationBand] = useState<[]>()
    const [manager, setManager] = useState<[]>()
    const [agreement, setAgreement] = useState<[]>()
    const [employeeInfo, setEmployeeInfo] = useState<[]>()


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
                const designationData = JSON.parse(response)?.data;
                if (designationData) {
                    setDesignation(designationData)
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

    useEffect(() => {
        setFetching(true)
        httpGet(`/users/designation-band`)
            .then((response: any) => {
                const designationBandData = JSON.parse(response)?.data;
                if (designationBandData) {
                    setAgreement(designationBandData)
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

    useEffect(() => {
        setFetching(true)
        httpGet(`/users/getAllEmployees`)
            .then((response: any) => {
                const managerData = JSON.parse(response)?.data;
                if (managerData) {
                    setManager(managerData)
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


    useEffect(() => {
        setFetching(true)
        httpGet(`users/service-agreement`)
            .then((response: any) => {
                const agreementData = JSON.parse(response)?.data;
                if (agreementData) {
                    setAgreement(agreementData)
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

    useEffect(() => {
        setFetching(true)
        httpGet(`/users/emp-info`)
            .then((response: any) => {
                const employeInfodata = JSON.parse(response)?.data;
                if (employeInfodata) {
                    setEmployeeInfo(employeInfodata)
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
    }, [])


    return (
        <EmployeeInfoView
            navigation={Navigation}
            designationData={designation}
            designationBandData={designationBand}
            managerData={manager}
            agreementData={agreement}
            employeeInfoData={employeeInfo}
        />
    )
}
export default EmployeeInfoScreen;


