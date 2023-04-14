import * as React from 'react';
import {
    NavigationContainer,
    createNavigationContainerRef
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
    createDrawerNavigator,
    DrawerContentScrollView,
    DrawerItemList
} from '@react-navigation/drawer';
import Login from '../screens/loginscreen/index';
import DashBoard from '../screens/DashBoardScreen/index';
import Food from '../screens/FoodScreen/index';
import History from '../screens/HistoryScreen/index';
import PlaceOrder from '../screens/PlaceOrderScreen/index';
import { Image, StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import RNDrawer from '../component/RNDrawer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import { useEffect, useState } from 'react';
import { httpGet } from '../utils/http';
import styles from './styles';
import { color } from '../utils/constants/color';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
const navigationRef = createNavigationContainerRef();

const NavigationDrawer = (props: any) => {
    const { navigation } = props;

    const [namedisplay, setNamedisplay] = useState<string | null>('');
    const [surnamedisplay, setSurnamedisplay] = useState<string | null>();
    const [empdisplay, setEmpisplay] = useState<string | null>();
    const [empImg, setEmpImg] = useState<string>();

    useEffect(() => {
        httpGet('api/user')
            .then(async (response: any) => {
                if (response !== null) {
                    const EmployeeName = await JSON.parse(response).first_name;
                    const EmployeeLastName = await JSON.parse(response)
                        .last_name;
                    const EmpID = await JSON.parse(response).employee_id;
                    const EmpIMage = await JSON.parse(response).profile_path;

                    AsyncStorage.setItem('EmployeeName', EmployeeName);
                    AsyncStorage.setItem('EmployeeLastName', EmployeeLastName);
                    AsyncStorage.setItem('EmpID', EmpID);
                    AsyncStorage.setItem('EmpIMage', EmpIMage);
                }
            })
            .catch((error) => {});
    }, []);

    const profileName = async () => {
        const nameProfile = await AsyncStorage.getItem('EmployeeName');
        setNamedisplay(nameProfile);
        const empName = await AsyncStorage.getItem('EmployeeLastName');
        setSurnamedisplay(empName);
        const empId = await AsyncStorage.getItem('EmpID');
        setEmpisplay(empId);
        const empImage = await AsyncStorage.getItem('EmpIMage');
        if (empImage !== null) {
            setEmpImg(empImage);
        }
    };

    useEffect(() => {
        profileName();
    }, []);

    function CustomDrawerContent(props: any) {
        const { navigation } = props;

        const removeData = async () => {
            try {
                await AsyncStorage.removeItem('AuthToken');
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'Login' }]
                });
            } catch (error) {
                return false;
            }
        };

        return (
            <View style={styles.mainView}>
                <View style={styles.viewImg}>
                    <View>
                        <Image source={{ uri: empImg }} style={styles.Img} />
                    </View>
                    <View style={styles.TextView}>
                        <Text style={styles.textname}>
                            {namedisplay} {surnamedisplay}
                        </Text>
                        <Text style={styles.textname1}>
                            EMP ID: {empdisplay}
                        </Text>
                    </View>
                </View>
                <DrawerContentScrollView
                    {...props}
                    contentContainerStyle={{
                        backgroundColor: color.OFF_WHITE
                    }}
                >
                    <DrawerItemList {...props} />
                </DrawerContentScrollView>
                <View style={styles.viewLogOut}>
                    <TouchableOpacity
                        style={styles.logOut}
                        onPress={removeData}
                    >
                        <Image
                            source={require('../assets/Images/LogOutIcon.png')}
                            style={{ height: 24, width: 24, marginRight: 16 }}
                        />
                        <Text style={styles.logOutText}>Logout</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    return (
        <Drawer.Navigator
            initialRouteName="DashBoard"
            screenOptions={{
                headerShown: true,
                swipeEnabled: true,
                headerStyle: {
                    backgroundColor: color.WHITE
                },
                drawerStyle: {
                    width: 280
                },
                headerTitle: 'Dashboard',
                headerTitleAlign: 'left',
                drawerItemStyle: {
                    backgroundColor: color.OFF_WHITE
                },
                headerTintColor: color.DARK_BLUE,
                headerTitleStyle: {
                    color: color.GREY_COLOR
                }
            }}
            drawerContent={(props) => <CustomDrawerContent {...props} />}
        >
            <Drawer.Screen
                name="Dashboard"
                component={DashBoard}
                options={{
                    drawerIcon: ({}) => (
                        <RNDrawer
                            source={require('../assets/Images/Dashboard.png')}
                        />
                    ),
                    drawerStyle: {
                        backgroundColor: color.OFF_WHITE
                    },
                    drawerActiveTintColor: color.DARK_BLUE,
                    drawerLabelStyle: {
                        fontWeight: '400',
                        fontSize: 14,
                        fontFamily: 'Poppins-Regular'
                    }
                }}
            />
            <Drawer.Screen
                name="Food"
                component={FoodNavigation}
                options={{
                    drawerIcon: ({}) => (
                        <RNDrawer
                            source={require('../assets/Images/fork.png')}
                        />
                    ),
                    headerShown: false,
                    drawerStyle: {
                        backgroundColor: color.OFF_WHITE
                    },
                    drawerActiveTintColor: color.DARK_BLUE,
                    drawerLabelStyle: {
                        fontWeight: '400',
                        fontSize: 14,
                        fontFamily: 'Poppins-Regular'
                    }
                }}
            />
        </Drawer.Navigator>
    );
};

const Navigation = (navigation: any) => {
    return (
        <NavigationContainer independent={true} ref={navigationRef}>
            <Stack.Navigator initialRouteName="Login">
                <Stack.Screen
                    name="Login"
                    component={Login}
                    options={{
                        headerShown: false
                    }}
                />
                <Stack.Screen
                    name="NavigationDrawer"
                    component={NavigationDrawer}
                    options={{ headerShown: false }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

const FoodNavigation = (props: any) => {
    const { navigation } = props;

    return (
        <Stack.Navigator>
            <Stack.Screen
                name="Food Menu"
                component={Food}
                options={{
                    headerRight: () => (
                        <TouchableOpacity
                            onPress={() => navigation.navigate('History')}
                        >
                            <MaterialCommunityIcons
                                name="history"
                                color={color.DARK_BLUE}
                                size={24}
                            />
                        </TouchableOpacity>
                    ),
                    headerTitleAlign: 'left',
                    headerShadowVisible: true,
                    headerLeft: () => (
                        <TouchableOpacity
                            onPress={() => navigation.openDrawer()}
                            style={{ marginRight: 24 }}
                        >
                            <Entypo name="menu" color={color.DARK_BLUE} size={24} />
                        </TouchableOpacity>
                    )
                }}
            />
            <Stack.Screen
                name="History"
                component={History}
                options={{
                    headerShown: true,
                    headerLeft: () => (
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Food Menu')}
                            style={{ marginVertical: 10, marginRight: 20 }}
                        >
                            <Entypo
                                name="chevron-left"
                                color={color.DARK_BLUE}
                                size={24}
                            />
                        </TouchableOpacity>
                    ),
                    headerTitleStyle: {
                        fontFamily: 'Poppins-Regular',
                        fontWeight: '700',
                        fontSize: 18,
                        color: color.GREY_COLOR
                    },
                    headerStyle: { backgroundColor: color.WHITE }
                }}
            />
            <Stack.Screen
                name="Dinner Order"
                component={PlaceOrder}
                options={{
                    headerShown: true,
                    headerLeft: () => (
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Food Menu')}
                            style={{ marginVertical: 10, marginRight: 20 }}
                        >
                            <Entypo
                                name="chevron-left"
                                color={color.DARK_BLUE}
                                size={24}
                            />
                        </TouchableOpacity>
                    ),
                    headerTitleStyle: {
                        fontFamily: 'Poppins-Regular',
                        fontWeight: '700',
                        fontSize: 18,
                        color: color.GREY_COLOR
                    },
                    headerStyle: { backgroundColor: color.WHITE }
                }}
            />
        </Stack.Navigator>
    );
};

export default Navigation;
