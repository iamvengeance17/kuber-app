import React from "react";
import { View } from "react-native";
import RNText from "../../component/RNText";

type BackgroundInfoScreen={
    navigation:any
}

const BackgroundInfoScreen:React.FC<BackgroundInfoScreen>=()=>{
    return(
        <View>
            <RNText>Hello</RNText>
        </View>
    )
}

export default BackgroundInfoScreen;