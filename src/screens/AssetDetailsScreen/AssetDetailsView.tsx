import React from "react";
import { View } from "react-native";
import RNText from "../../component/RNText";
import styles from "./styles";
import { SafeAreaView, ScrollView } from "react-native";
import { stringText } from "../../utils/constants/stringsText";
import RNImage from "../../component/RNImage";




type AssetDetailsScreen = {
    navigation: any
}

const AssetDetailsCard: React.FC<{
    laptopName: string;
    laptop_model_no:string;
    ram_size: string;
    hard_disk_size: string;
    assigned_on:string;
}> = ({laptopName,laptop_model_no,ram_size,hard_disk_size,assigned_on}) => {
        return (
            <SafeAreaView>
                <ScrollView>
                    <View style={styles.container}>
                            <View  style={styles.laptopContainer}>
                                <View style={{alignContent:'center',justifyContent:'center',alignItems:'center'}}>
                                    <RNImage 
                                        source={require('../../assets/Images/laptopIcon.png')}
                                        style={styles.laptopIcon}
                                    />
                                </View>
                                <View style={{marginTop:6,rowGap:3}}>
                                    <RNText>{stringText.LaptopId} : {laptop_model_no}</RNText>
                                    <RNText>{stringText.Ram} : {ram_size}</RNText>
                                    <RNText>{stringText.HardDisk} : {hard_disk_size}</RNText>
                                    <RNText>{stringText.Make} : {laptopName}</RNText>
                                    <RNText>{stringText.AssignedOn} : {assigned_on}</RNText>
                                </View>
                            </View>
                    </View>
                </ScrollView>
            </SafeAreaView>
        )
    }

export default AssetDetailsCard;