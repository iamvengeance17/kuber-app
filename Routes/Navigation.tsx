import * as React from 'react';
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import Login from '../screens/Login';
import Logout from '../screens/Logout';
import DashBoard from '../screens/DashBoard';
import Attendance from '../screens/Attendance';
import Food from '../screens/Food';
import History from '../screens/History';
import PlaceOrder from '../screens/PlaceOrder';
import { initialSplashScreen } from '../screens/initialSplashScreen';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
const navigationRef = createNavigationContainerRef()

const NavigationDrawer = () =>{
    return(
        <Drawer.Navigator initialRouteName='DashBoard'
            screenOptions={{

                headerShown:true,
                swipeEnabled:true,
                headerStyle:{
                    backgroundColor:'#FFFFFF',
                },
                drawerStyle:{
                    width:280
                },
                headerTitle:'Kuber',
                
            }}       
        >
            <Drawer.Screen
                name='DashBoard' component={DashBoard}
                />
            <Drawer.Screen name='Attendance' component={Attendance} />
            <Drawer.Screen name="Food" component={Food}  />
            <Drawer.Screen name='Logout' component={Logout} />

        </Drawer.Navigator>
    )
}

const Navigation =()=>{
    return(
        <NavigationContainer independent={true} ref={navigationRef}>

            <Stack.Navigator
            initialRouteName='Login'
            >
                <Stack.Screen
                name='Login' component={Login}
                />
                <Stack.Screen
                name='NavigationDrawer' component={NavigationDrawer} options={{headerShown:false}}
                />
                {/* <Stack.Screen
                name='DashBoard' component={DashBoard}
                /> */}
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default Navigation;