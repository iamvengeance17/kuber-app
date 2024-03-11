import React from "react";
import { View } from "react-native";
import RNText from "../../component/RNText";
import styles from "./styles";
import { color } from "../../utils/constants/color";
import { SafeAreaView, ScrollView } from "react-native";
import { stringText } from "../../utils/constants/stringsText";
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Text } from "react-native-paper";
import RNImage from "../../component/RNImage";


// const assetDetailsResponseData = [
//     {
//         "assigned_on": "2023-08-10T00:00:00.000Z",
//         "laptopName": "Logitech",
//         "id": 590,
//         "ram_size": "NA",
//         "hard_disk_size": "NA",
//         "laptop_no": "MO-04",
//         "laptop_model_no": "M90",
//         "laptop_make": "38"
//     },
//     {
//         "assigned_on": "2019-01-17T18:30:00.000Z",
//         "laptopName": "Apple",
//         "id": 5,
//         "ram_size": "8GB",
//         "hard_disk_size": "1 TB",
//         "laptop_no": "MM-15",
//         "laptop_model_no": "A1347",
//         "laptop_make": "8"
//     },
//     {
//         "assigned_on": "2018-12-23T18:30:00.000Z",
//         "laptopName": "Apple",
//         "id": 7,
//         "ram_size": "8GB",
//         "hard_disk_size": "500 GB ",
//         "laptop_no": "MM-08",
//         "laptop_model_no": "A1347",
//         "laptop_make": "8"
//     },
//     {
//         "assigned_on": "2018-07-29T18:30:00.000Z",
//         "laptopName": "Apple",
//         "id": 9,
//         "ram_size": "10GB",
//         "hard_disk_size": "500GB",
//         "laptop_no": "MM-05",
//         "laptop_model_no": "A1347",
//         "laptop_make": "8"
//     },
//     {
//         "assigned_on": "2023-08-10T00:00:00.000Z",
//         "laptopName": "Logitech",
//         "id": 590,
//         "ram_size": "NA",
//         "hard_disk_size": "NA",
//         "laptop_no": "MO-04",
//         "laptop_model_no": "M90",
//         "laptop_make": "38"
//     },
//     {
//         "assigned_on": "2019-01-17T18:30:00.000Z",
//         "laptopName": "Apple",
//         "id": 5,
//         "ram_size": "8GB",
//         "hard_disk_size": "1 TB",
//         "laptop_no": "MM-15",
//         "laptop_model_no": "A1347",
//         "laptop_make": "8"
//     },
//     {
//         "assigned_on": "2018-12-23T18:30:00.000Z",
//         "laptopName": "Apple",
//         "id": 7,
//         "ram_size": "8GB",
//         "hard_disk_size": "500 GB ",
//         "laptop_no": "MM-08",
//         "laptop_model_no": "A1347",
//         "laptop_make": "8"
//     },
//     {
//         "assigned_on": "2018-07-29T18:30:00.000Z",
//         "laptopName": "Apple",
//         "id": 9,
//         "ram_size": "10GB",
//         "hard_disk_size": "500GB",
//         "laptop_no": "MM-05",
//         "laptop_model_no": "A1347",
//         "laptop_make": "8"
//     }
// ]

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