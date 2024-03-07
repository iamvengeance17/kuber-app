import React from "react";
import { View } from "react-native";
import RNText from "../../component/RNText";

type EmployeeListScreen={
    navigation:any
}

const EmployeeListScreen:React.FC<EmployeeListScreen>=()=>{
    return(
        <View>
            <RNText>Hello</RNText>
        </View>
    )
}

export default EmployeeListScreen;