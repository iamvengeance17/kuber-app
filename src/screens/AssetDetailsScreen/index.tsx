import React from "react";
import { View } from "react-native";
import RNText from "../../component/RNText";

type AssetDetailsScreen={
    navigation:any
}

const AssetDetailsScreen:React.FC<AssetDetailsScreen>=()=>{
    return(
        <View>
            <RNText>Hello</RNText>
        </View>
    )
}

export default AssetDetailsScreen;