import React, {useEffect} from "react";
import { CommonActions, StackActions } from '@react-navigation/native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { navigationRef } from "../Routes/Navigation";

 export const InitialSplashScreen =(navigation:any)=>{
    const stayLogin = async () => {
        const usertoken = await AsyncStorage.getItem('AuthToken')
        if (usertoken !== null) {
            navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [
                    { name: 'Login' }
                  ],
                })
              );
        } else {
            navigation.dispatch(
                StackActions.replace('Login')
            )
        }
    }

    useEffect(() => {
        stayLogin()
    })
    return(
        <>
        </>
    )
}