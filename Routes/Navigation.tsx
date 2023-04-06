import * as React from 'react';
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItem, DrawerItemList } from '@react-navigation/drawer';
import Login from '../screens/Login';
import DashBoard from '../screens/DashBoard';
import Attendance from '../screens/Attendance';
import Food from '../screens/Food';
import History from '../screens/History';
import PlaceOrder from '../screens/PlaceOrder';
import { InitialSplashScreen } from '../screens/initialSplashScreen';
import { Image, StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import RNDrawer from '../component/RNDrawer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Entypo from "react-native-vector-icons/Entypo";
import { color } from 'react-native-reanimated';
import { useEffect, useState } from 'react';
import { httpGet } from '../utils/http';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
const navigationRef = createNavigationContainerRef()

const NavigationDrawer = (props: any) => {

    const { navigation } = props

    const [namedisplay, setNamedisplay] = useState();
    const [surnamedisplay, setSurnamedisplay] = useState();
    const [empdisplay, setEmpisplay] = useState();
    const [empImg, setEmpImg] = useState();


    useEffect(() => {
        httpGet('api/user')
            .then(async (response: any) => {
                if (response !== null) {
                    const EmployeeName = await JSON.parse(response).first_name
                    const EmployeeLastName = await JSON.parse(response).last_name
                    const EmpID = await JSON.parse(response).employee_id
                    const EmpIMage = await JSON.parse(response).profile_path

                    AsyncStorage.setItem("EmployeeName", EmployeeName)
                    AsyncStorage.setItem("EmployeeLastName", EmployeeLastName)
                    AsyncStorage.setItem("EmpID", EmpID)
                    AsyncStorage.setItem("EmpIMage", EmpIMage)
                }
            }
            ).catch((error) => {
            })
    }, [])

    const profileName = async () => {
        const nameProfile = await AsyncStorage.getItem('EmployeeName');
        setNamedisplay(nameProfile)
        const empName = await AsyncStorage.getItem('EmployeeLastName');
        setSurnamedisplay(empName)
        const empId = await AsyncStorage.getItem('EmpID');
        setEmpisplay(empId)
        const empImage = await AsyncStorage.getItem('EmpIMage');
        setEmpImg(empImage)

    }

    useEffect(() => {
        profileName();
    }, [])

    function CustomDrawerContent(props: any) {

        const { navigation } = props

        const removeData = async () => {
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

        return (
            <View
                style={styles.mainView}
            >
                <View style={styles.viewImg}>
                    <View>
                        <Image source={{ uri: empImg }} style={styles.Img} />
                    </View>
                    <View style={styles.TextView}>
                        <Text style={styles.textname}>{namedisplay} {surnamedisplay}</Text>
                        <Text style={styles.textname1}>EMP ID: {empdisplay}</Text>
                    </View>

                </View>
                <DrawerContentScrollView {...props}
                    contentContainerStyle={{
                        backgroundColor: '#F8F8F8'
                    }}
                >
                    <DrawerItemList {...props} />
                </DrawerContentScrollView>

                {/* <View
                    style={{
                        width: '100%',
                        borderRadius: 0,
                        borderWidth: 0.5,
                        borderColor: '#D9D9D9',
                        position: 'absolute',
                        right: 0,
                        left: 0,
                        bottom: 85
                    }}
                ></View> */}
                <View
                    style={styles.viewLogOut}
                >
                    {/* <Image source={require('../Images/Logout.png')} style={styles.ImglogOut} /> */}
                    <TouchableOpacity
                        style={styles.logOut}
                        onPress={removeData}
                    >
                        <Image source={require('../Images/LogOutIcon.png')} style={{height:24, width:24, marginRight:16}}/>
                        <Text
                            style={styles.logOutText}
                        >Logout</Text>
                    </TouchableOpacity>

                </View>

            </View>
        );
    }

    return (
        <Drawer.Navigator initialRouteName='DashBoard'
            screenOptions={{
                headerShown: true,
                swipeEnabled: true,
                headerStyle: {
                    backgroundColor: '#FFFFFF',
                },
                drawerStyle: {
                    width: 280
                },
                headerTitle: 'Dashboard',
                headerTitleAlign: 'left',
                drawerItemStyle:{
                    backgroundColor:'#F8F8F8'
                },
                headerTintColor: '#193C6D',
                headerTitleStyle: {
                    color: '#2F2F2F'
                },
                
            }}
            drawerContent={(props) => <CustomDrawerContent {...props} />}
        >
            <Drawer.Screen
                name='Dashboard' component={DashBoard}
                options={{
                    drawerIcon: ({ }) => (
                        <RNDrawer source={require('../Images/Dashboard.png')} />
                    ),
                    drawerStyle:{
                        backgroundColor:'#F8F8F8'
                    },
                    drawerActiveTintColor:'#193C6D',
                    drawerLabelStyle: {
                        fontWeight: '400',
                        fontSize: 14,
                        fontFamily: 'Poppins-Regular'
                    }
                }}
            />
            {/* <Drawer.Screen name='Attendance' component={Attendance}
                options={{
                    drawerIcon: ({ }) => (
                        <RNDrawer source={require('../Images/id.png')} />
                    )
                }}
            /> */}
            <Drawer.Screen name='Food' component={FoodNavigation}
                options={{
                    drawerIcon: ({ }) => (
                        <RNDrawer source={require('../Images/fork.png')} />
                    ),
                    headerShown: false,
                    drawerStyle:{
                        backgroundColor:'#F8F8F8'
                    },
                    drawerActiveTintColor:'#193C6D',
                    drawerLabelStyle: {
                        fontWeight: '400',
                        fontSize: 14,
                        fontFamily: 'Poppins-Regular'
                    }
                }} />
        </Drawer.Navigator>
    )
}

const Navigation = (navigation: any) => {

    return (
        <NavigationContainer independent={true} ref={navigationRef}>
            <Stack.Navigator
                initialRouteName='Login'
            >
                <Stack.Screen
                    name='Login' component={Login}
                    options={{
                        headerShown: false
                    }}
                />

                <Stack.Screen
                    name='NavigationDrawer' component={NavigationDrawer} options={{ headerShown: false }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

const FoodNavigation = (props: any) => {
    const { navigation } = props

    return (

        <Stack.Navigator>
            <Stack.Screen name='Food Menu' component={Food}
                options={{
                    headerRight: () => (
                        <TouchableOpacity
                            onPress={() => navigation.navigate('History')}
                        >
                            <MaterialCommunityIcons name="history" color={'#193C6D'} size={24} />

                        </TouchableOpacity>
                    ),
                    headerTitleAlign: 'left',
                    headerShadowVisible: true,
                    headerLeft: () => (
                        <TouchableOpacity
                            onPress={() => navigation.openDrawer()}
                            style={{marginRight: 24}}
                        >
                            <Entypo name="menu" color={'#193C6D'} size={24} />
                        </TouchableOpacity>

                    )
                }}

            />
            <Stack.Screen name='History' component={History} 
            options={{
                headerShown:true,
                headerLeft: ()=>(
                    <TouchableOpacity
                            onPress={() => navigation.navigate('Food Menu')}
                            style={{marginVertical:10, marginRight:20}}
                        >
                            <Entypo name="chevron-left" color={'#193C6D'} size={24} />
                        </TouchableOpacity>
                ),
                headerTitleStyle:{fontFamily:'Poppins-Regular', fontWeight:'700', fontSize:18, color:'#2F2F2F'},
                headerStyle:{backgroundColor:'#FFFFFF'}
                
            }} />
            <Stack.Screen name='Dinner Order' component={PlaceOrder}
            options={{
                headerShown:true,
                headerLeft: ()=>(
                    <TouchableOpacity
                            onPress={() => navigation.navigate('Food Menu')}
                            style={{marginVertical:10, marginRight:20}}
                        >
                            <Entypo name="chevron-left" color={'#193C6D'} size={24} />
                        </TouchableOpacity>
                ),
                headerTitleStyle:{fontFamily:'Poppins-Regular', fontWeight:'700', fontSize:18, color:'#2F2F2F'},
                headerStyle:{backgroundColor:'#FFFFFF'}
                
            }}
            />
        </Stack.Navigator>

    )
}

const styles = StyleSheet.create({
    mainView: {
        flex: 1,
        height: '100%',
        borderBottomWidth: 1,
        borderBottomColor: '#F8F8F8',
        
    },
    Img: {
        height: 56,
        width: 56,
        borderWidth: 2,
        borderRadius: 100,
        margin: 10
    },
    viewImg: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        height:100
    },
    TextView: {
        textAlign: 'center',
        marginTop: 20,
        marginLeft: 20
    },
    drawerImg: {
        marginHorizontal: -15
    },
    logOut: {
        // position: 'absolute',
        // right: 0,
        // left: 60,
        // bottom: 45
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'center'

    },
    logOutText: {
        color: '#2F2F2F',
        fontSize: 16,
        fontWeight: '400',
        fontFamily:'Poppins-Regular'
    },
    viewLogOut: {
        justifyContent: 'flex-start',
        flexDirection: 'row',
        marginBottom:68,
        marginLeft:16
    },
    ImglogOut: {
        // position: 'absolute',
        right: 0,
        left: 30,
        bottom: 45
    },
    textname: {
        color: '#2F2F2F',
        fontWeight: '600',
        fontSize: 14,
        fontFamily:'Poppins-Regular'
    },
    textname1: {
        color: '#9D9D9D',
        fontFamily:'Poppins-Regular',
        fontWeight: '400',
        fontSize: 12,
        marginTop:3

    }
})

export default Navigation;

