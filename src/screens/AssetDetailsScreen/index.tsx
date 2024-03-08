import React, { useState, useEffect } from "react";
import AssetDetailsView from "./AssetDetailsView";
import { httpGet } from "../../utils/http";
import { stringText } from "../../utils/constants/stringsText";
import { SafeAreaView, ScrollView, View, Text } from "react-native";
import { UseDispatch,useDispatch,useSelector } from "react-redux";
import { fetchAssetDetails,userAssetDetails } from "../../services/slice/assetDetailsSlice";


export type Props = {
    navigation: any
}

export type AssetDetailsType = {
    laptopName: string;
    laptop_model_no: string;
    ram_size: string;
    hard_disk_size: string;
    assigned_on: Date;
}


const AssetDetailsScreen = (props: Props) => {

    const dispatch = useDispatch();
    const {isLoading,error,asset} = useSelector(userAssetDetails);

    const { navigation } = props;
    const [assetDetails, setAssetDetails] = useState<AssetDetailsType[]>([])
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

    useEffect(() => {
        setFetching(true)
        httpGet(`/assets`)
            .then((response: any) => {
                const assetData = JSON.parse(response)?.data;
                if (assetData) {
                    setAssetDetails(assetData)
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



    return (
        <SafeAreaView>
            <ScrollView>
                <View>
                    {assetDetails?.map((data: AssetDetailsType, index: number) => (
                        <View key={index}>
                            <AssetDetailsView
                                laptopName={data.laptopName}
                                laptop_model_no={data.laptop_model_no}
                                ram_size={data.ram_size}
                                hard_disk_size={data.hard_disk_size}
                                assigned_on={data.assigned_on}
                            />

                        </View>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default AssetDetailsScreen;