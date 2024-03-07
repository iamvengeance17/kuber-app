import React from "react";
import { View } from "react-native";
import RNText from "../../component/RNText";
import styles from "./styles";
import { stringText } from "../../utils/constants/stringsText";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native-gesture-handler";


const assetDetailsResponseData = [
    {
        "assigned_on": "2023-08-10T00:00:00.000Z",
        "laptopName": "Logitech",
        "id": 590,
        "ram_size": "NA",
        "hard_disk_size": "NA",
        "laptop_no": "MO-04",
        "laptop_model_no": "M90",
        "laptop_make": "38"
    },
    {
        "assigned_on": "2019-01-17T18:30:00.000Z",
        "laptopName": "Apple",
        "id": 5,
        "ram_size": "8GB",
        "hard_disk_size": "1 TB",
        "laptop_no": "MM-15",
        "laptop_model_no": "A1347",
        "laptop_make": "8"
    },
    {
        "assigned_on": "2018-12-23T18:30:00.000Z",
        "laptopName": "Apple",
        "id": 7,
        "ram_size": "8GB",
        "hard_disk_size": "500 GB ",
        "laptop_no": "MM-08",
        "laptop_model_no": "A1347",
        "laptop_make": "8"
    },
    {
        "assigned_on": "2018-07-29T18:30:00.000Z",
        "laptopName": "Apple",
        "id": 9,
        "ram_size": "10GB",
        "hard_disk_size": "500GB",
        "laptop_no": "MM-05",
        "laptop_model_no": "A1347",
        "laptop_make": "8"
    },
    {
        "assigned_on": "2023-08-10T00:00:00.000Z",
        "laptopName": "Logitech",
        "id": 590,
        "ram_size": "NA",
        "hard_disk_size": "NA",
        "laptop_no": "MO-04",
        "laptop_model_no": "M90",
        "laptop_make": "38"
    },
    {
        "assigned_on": "2019-01-17T18:30:00.000Z",
        "laptopName": "Apple",
        "id": 5,
        "ram_size": "8GB",
        "hard_disk_size": "1 TB",
        "laptop_no": "MM-15",
        "laptop_model_no": "A1347",
        "laptop_make": "8"
    },
    {
        "assigned_on": "2018-12-23T18:30:00.000Z",
        "laptopName": "Apple",
        "id": 7,
        "ram_size": "8GB",
        "hard_disk_size": "500 GB ",
        "laptop_no": "MM-08",
        "laptop_model_no": "A1347",
        "laptop_make": "8"
    },
    {
        "assigned_on": "2018-07-29T18:30:00.000Z",
        "laptopName": "Apple",
        "id": 9,
        "ram_size": "10GB",
        "hard_disk_size": "500GB",
        "laptop_no": "MM-05",
        "laptop_model_no": "A1347",
        "laptop_make": "8"
    }
]

type AssetDetailsScreen = {
    navigation: any
}

const AssetDetailsScreen: React.FC<AssetDetailsScreen> = () => {
    return (
        <SafeAreaView>
            <ScrollView>
                <View style={styles.container}>
                    {assetDetailsResponseData.map((laptop, index) => (
                        <View key={index} style={styles.laptopContainer}>
                            <View style={{ flexDirection: 'row' }}>
                                <RNText>{stringText.LaptopId}</RNText>
                                <RNText> : {laptop.id} </RNText>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <RNText>{stringText.Ram}</RNText>
                                <RNText> : {laptop.ram_size}</RNText>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <RNText>{stringText.HardDisk}</RNText>
                                <RNText> : {laptop.hard_disk_size}</RNText>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <RNText>{stringText.Make}</RNText>
                                <RNText> : {laptop.laptopName}</RNText>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <RNText>{stringText.AssignedOn}</RNText>
                                <RNText> : {laptop.assigned_on}</RNText>
                            </View>

                        </View>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default AssetDetailsScreen;