import AsyncStorage from "@react-native-async-storage/async-storage";
import React from "react";
import {SafeAreaView, StyleSheet, Text,TouchableOpacity} from 'react-native';
import Navigation from "../Routes/Navigation";

const Logout=(props: any)=>{

    const { navigation } = props

    const removeData= async ()=>{
        try {
            await AsyncStorage.removeItem('AuthToken');
            navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }]
            })
        } catch (error) {
            return false;
        }
    }


    return(
        <SafeAreaView>
            <TouchableOpacity
            style={styles.logOut}
            onPress={removeData}
            >
                <Text
                style={styles.logOutText}
                >Logout</Text>
            </TouchableOpacity>
        </SafeAreaView>
    )
}


const styles =StyleSheet.create({
    mainView:{

    },
    logOut:{
        borderWidth:1,
        width:50,
        height:25
    },
    logOutText:{
        borderWidth:1,
        borderColor:'red',
        textAlign:'center'
    }

})

export default Logout;