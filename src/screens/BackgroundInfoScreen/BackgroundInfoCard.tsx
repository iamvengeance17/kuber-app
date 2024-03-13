import React from "react";
import { View } from "react-native";
import { styles } from "./styles"
import RNText from "../../component/RNText";

type props={
    data:any
}

const BackgroundInfoCard:React.FC<props>=({data})=>{
    return(
        <View
            key={data?.id}
            style={{ paddingHorizontal: 16 }}
        >
            <RNText style={{color:"#000000"}}>
                {data.course_of_study}
            </RNText>
            
        </View>
    )
}

export default BackgroundInfoCard;
