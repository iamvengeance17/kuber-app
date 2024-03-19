import react, { useState, useEffect } from "react";
import { httpGet } from "../../utils/http";
import EmployeeInfoView from "./EmployeeInfoView";
import RNText from "../../component/RNText";
import { SafeAreaView } from "react-native";
import EmployeeInfoViewTab2 from "./EmployeeInfoViewTab2";
import EmployeeInfoViewTab3 from "./EmployeeInfoViewTab3";
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { stringText } from "../../utils/constants/stringsText";

const Tab = createMaterialTopTabNavigator();

export type Props = {
    navigation: any
}

export type EmployeeInfoType = {
    designation: any
    designationBand: any
    manager: any
    agreement: any
    employeeInfo: any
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
                    // console.log("Designation Data :- ", designationData)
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
                    setDesignationBand(designationBandData)
                    // console.log("Designation Band Data :- ", designationBandData);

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
                    // console.log("Manager Data :- ", managerData);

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
                    // console.log("Agreement Data :- ", agreementData);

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
                const employeeInfodata = JSON.parse(response)?.data;
                if (employeeInfodata) {
                    setEmployeeInfo(employeeInfodata)
                    // console.log("Employee Information Data :- ", employeeInfodata);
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
        <Tab.Navigator>
            <Tab.Screen name="Tab1" component={EmployeeInfoView} />
            <Tab.Screen name="Tab2" component={EmployeeInfoViewTab2} />
            <Tab.Screen name="Tab3" component={EmployeeInfoViewTab3} />
        </Tab.Navigator>
    )
}
export default EmployeeInfoScreen;