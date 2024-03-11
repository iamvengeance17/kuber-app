import { useState,useEffect } from "react";
import { httpGet } from "../../utils/http";
import EmployeeInfoView from "./EmployeeInfoView";
import RNText from "../../component/RNText";




export type Props = {
    navigation: any
}

export type EmployeeInfoType =  {
    
}


const EmployeeInfoScreen = ()=>{
    return(
        <RNText>Employee Screen</RNText>
    )
}
export default EmployeeInfoScreen;


