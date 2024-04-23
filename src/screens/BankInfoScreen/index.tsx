import React, { useState, useEffect } from "react";
import { httpGet } from "../../utils/http";
import { SafeAreaView, ScrollView, Text, View } from "react-native";
import RNActivityIndicator from "../../component/Loader";
import { stringText } from "../../utils/constants/stringsText";
import BankInfoView from "./BankInfoView";


export type Props = {
    navigation: any
}

export type BankInfoType = {
    bank_name: string,
    id_bank: String,
    branch_name: String,
    account_type: Number,
    bank_branch_address_no1: String,
    bank_branch_address_no2: String,
    city: String,
    id_state: String,
    id_country: Number,
    account_no: String
}

const BankInfoScreen = (props:Props) => {
    const [fetching, setFetching] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);
    const [bankInfo, setBankInfo] = useState<String>('');
    const [countries, setCountries] = useState<String>('');
    const [states, setStates] = useState<String>('');
    const [accountType, setAccountType] = useState<String>('');

useEffect(()=>{
    console.log(bankInfo.bank_name);
    
},[bankInfo]);

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };



    useEffect(() => {
        setFetching(true)
        httpGet(`/bank-info`)
            .then((response: any) => {
                const employeeBankInfoData = JSON.parse(response)?.data;
                console.log(employeeBankInfoData);
                if (employeeBankInfoData) {
                    setBankInfo(employeeBankInfoData)
                }
                setFetching(false)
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
            })
        httpGet(`/users/countries`)
            .then((response: any) => {
                const countries = JSON.parse(response)?.data;
                if (countries) {
                    setCountries(countries)
                }
                setFetching(false)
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
            })

        httpGet(`/users/states`)
            .then((response: any) => {
                const states = JSON.parse(response)?.data;
                if (states) {
                    setStates(states)
                }
                setFetching(false)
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
            })

        httpGet(`/bank-info/account-type`)
            .then((response: any) => {
                const accountType = JSON.parse(response)?.data;
                if (accountType) {
                    setAccountType(accountType)
                }
                setFetching(false)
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
            })

    }, [])
    return (
        <SafeAreaView>
            <ScrollView>
                <BankInfoView
                    bank_name={bankInfo?.bank_name}
                    id_bank={bankInfo?.id_bank}
                    branch_name={bankInfo?.branch_name}
                    account_type={0}
                    bank_branch_address_no1={bankInfo?.bank_branch_address_no1}
                    bank_branch_address_no2={bankInfo?.bank_branch_address_no2}
                    city={bankInfo?.city}
                    id_state={""}
                    id_country={0}
                    account_no={bankInfo?.account_no} />
            </ScrollView>
        </SafeAreaView>
    );
};

export default BankInfoScreen;
