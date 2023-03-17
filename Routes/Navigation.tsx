import * as React from 'react';
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import Login from '../screens/Login';
import DashBoard from '../screens/DashBoard';
import Attendance from '../screens/Attendance';
import Food from '../screens/Food';
import History from '../screens/History';
import PlaceOrder from '../screens/PlaceOrder';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
export const navigationRef = createNavigationContainerRef();

const Root = () =>{
    return(
        <Drawer.Navigator initialRouteName='Attendance'
            screenOptions={{
                headerShown:true,
                swipeEnabled:true,
                headerStyle:{
                    backgroundColor:'#FFFFFF',
                },
                drawerStyle:{
                    width:280
                },
                headerTitle:'Home Screen',
            }}       
        >
            <Drawer.Screen name='Attendance' component={Attendance} />
            <Drawer.Screen name="Food" component={Food}  />

        </Drawer.Navigator>
    )
}

const Navigation =()=>{
    return(
        <NavigationContainer ref={navigationRef} independent={true}>
            <Stack.Navigator
            initialRouteName='Login'
            >
                <Stack.Screen
                name='Login' component={Login}
                />
                <Stack.Screen
                name='Root' component={Root}
                />
                <Stack.Screen
                name='DashBoard' component={DashBoard}
                />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default Navigation;