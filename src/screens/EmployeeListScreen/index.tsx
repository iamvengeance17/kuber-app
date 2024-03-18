import React, { useEffect, useState } from "react";
import { SafeAreaView, ScrollView, TextInput, View } from "react-native";
import EmpListCard from "./EmployeeListCard";
import { httpGet } from "../../utils/http";
import { stringText } from "../../utils/constants/stringsText";
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from "./styles";
import { color } from "../../utils/constants/color";
import RNText from "../../component/RNText";

import RNActivityIndicator from "../../component/Loader";
import { TouchableOpacity } from "react-native-gesture-handler";
import { useNavigation } from "@react-navigation/native";
import EmployeeDetailsScreen from "../EmployeeDetailsScreen";
import { navigationStringText } from "../../utils/constants/navigationStringText";


type EmployeeListScreen = {
    navigation: any
}

export type EmployeeListType = {
    userId: number;
    employeeId: string;
    image: string;
    name: string;
    email: string;
    mobileNumber: string;
    isActive: boolean;
    manager: string;
    designation: string;
}

const EmployeeListScreen: React.FC<EmployeeListScreen> = ({navigation}) => {

    const [fetching, setFetching] = useState<boolean>(false);
    const [listData, setListData] = useState<EmployeeListType[]>([]);
    const [searchQuery, setSearchQuery] = useState<string>('');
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
        setFetching(true);
        httpGet(`/users`)
            .then((response: any) => {
                const empList = JSON.parse(response)?.data?.data;
                if (empList) {
                    setListData(empList);
                }
                setFetching(false);
            })
            .catch((err) => {
                console.error("Fetch error:", err);
                setFetching(false);
                errorHandlerClicked(true, `${stringText.SomethingWentwrong}`);
            });
    }, []);

    const filteredListData = listData.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

 

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={styles.searchEmployeeButtonText}>
                <Ionicons name="search" color={color.DARK_BLUE} size={24} />
                <TextInput
                    placeholder={stringText.SearchByTitle}
                    placeholderTextColor={color.ACCENT_BLUE}
                    style={styles.employeeListButtonText}
                    onChangeText={(text) => setSearchQuery(text)}
                />
            </View>
            <ScrollView>
                <View>
                    {filteredListData.map((data: EmployeeListType, index: number) => (
                        <View key={index}>
                            <TouchableOpacity activeOpacity={0.8} onPress={()=> navigation.navigate(navigationStringText.EmployeeDetails,{empId:data.userId})}>
                            <EmpListCard
                                mobileNumber={data.mobileNumber}
                                email={data.email}
                                userId={data.userId}
                                designation={data.designation}
                                name={data.name}
                                employeeId={data.employeeId}
                                image={data.image}
                                manager={data.manager}
                                isActive={data.isActive}
                            />
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>
            </ScrollView>
            <RNActivityIndicator animating={fetching} />
        </SafeAreaView>
    )
}

export default EmployeeListScreen;
