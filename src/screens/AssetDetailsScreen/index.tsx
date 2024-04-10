import React, { useState, useEffect } from "react";
import AssetDetailsView from "./AssetDetailsView";
import { httpGet } from "../../utils/http";
import { stringText } from "../../utils/constants/stringsText";
import { SafeAreaView, ScrollView, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { fetchAssetDetails, userAssetDetails } from "../../services/slice/assetDetailsSlice";
import RNActivityIndicator from "../../component/Loader";


export type Props = {
    navigation: any
}

export type AssetDetailsType = {
    laptopName: string;
    laptop_no: string;
    ram_size: string;
    hard_disk_size: string;
    assigned_on: string;
}


const AssetDetailsScreen = (props: Props) => {

    const dispatch = useDispatch();
    const { isLoading, error, asset } = useSelector(userAssetDetails);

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
        const assetData = asset
        if (assetData) {
            setAssetDetails(assetData.map((asset: AssetDetailsType) => ({
                ...asset,
                assigned_on: assignedOnDate(asset.assigned_on)
            })));
        }
        setFetching(isLoading)
    },[asset,isLoading])


    useEffect(()=>{
        if (error){
            errorHandlerClicked(true,error?.message)
        }
    },[error])


    useEffect(() => {
        setFetching(true)
        dispatch(fetchAssetDetails('/assets') as any)
        // httpGet(`/assets`)
        //     .then((response: any) => {
        //         const assetData = JSON.parse(response)?.data;
        //         if (assetData) {
        //             setAssetDetails(assetData.map((asset: AssetDetailsType) => ({
        //                 ...asset,
        //                 assigned_on: assignedOnDate(asset.assigned_on)
        //             })));
        //         }
        //         setFetching(false)
        //     }
        //     ).catch((err) => {
        //         setFetching(false);
        //         if (
        //             err?.response?.data?.message !== undefined &&
        //             err?.response?.data?.message !== null &&
        //             err?.response?.data?.message !== ''
        //         ) {
        //             errorHandlerClicked(true, err?.response?.data?.message);
        //         } else {
        //             errorHandlerClicked(
        //                 true,
        //                 `${stringText.SomethingWentwrong}`
        //             );
        //         }
        //     })
    }, []);

    const assignedOnDate = (dateString: string): string => {
        const date = new Date(dateString);
        const day = date.getDate();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    };



    return (
        <SafeAreaView style={{flex:1}}>
            <ScrollView>
                <View>
                    {assetDetails?.map((data: AssetDetailsType, index: number) => (
                        <View key={index}>
                            <AssetDetailsView
                                laptopName={data.laptopName}
                                laptop_no={data.laptop_no}
                                ram_size={data.ram_size}
                                hard_disk_size={data.hard_disk_size}
                                assigned_on={data.assigned_on}
                            />
                        </View>
                    ))}
                </View>
            </ScrollView>
            <RNActivityIndicator animating={fetching}/>
        </SafeAreaView>
    );
};

export default AssetDetailsScreen;