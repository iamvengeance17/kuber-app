import React from "react";
import { View } from "react-native";
import RNText from "../../component/RNText";

type EmployeeInfoScreen={
    navigation:any
}

const EmployeeInfoScreen:React.FC<EmployeeInfoScreen>=()=>{
    return(
        <View>
            <RNText>Hello</RNText>
        </View>
    )
}

export default EmployeeInfoScreen;