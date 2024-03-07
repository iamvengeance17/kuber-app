import React, { useState, useEffect } from "react";
import { View } from "react-native";
import AssetDetailsView from "./AssetDetailsView";
import { httpGet } from "../../utils/http";
import { stringText } from "../../utils/constants/stringsText";




export type Props = {
    navigation: any
}

const AssetDetailsScreen = (props: Props) => {

    const { navigation } = props;

    const [fetching, setFetching] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);


    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };


    const loadAssetDetails = () => {
        httpGet('/assets')
            .then((response: any) => {
                JSON.parse(response)?.data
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
        }
        return (
            <View> tc </View>
        );
    };

    export default AssetDetailsScreen;