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
import ServiceRequests from '../screens/ServiceRequestScreens/ServiceRequestsScreen';
import History from '../screens/HistoryScreen/index';
import PlaceOrder from '../screens/PlaceOrderScreen/index';
import { TouchableOpacity, View, Platform } from 'react-native';
import RNDrawer from '../component/RNDrawer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useEffect, useState } from 'react';
import { httpGet } from '../utils/http';
import styles from './styles';
import { color } from '../utils/constants/color';
import Attendance from '../screens/AttendanceScreen';
import RNText from '../component/RNText';
import RNImage from '../component/RNImage';
import ErrorHandlerPopup from '../component/ErrorHandlerPopup';
import LogoutPopup from '../component/LogOutMessagePopup';
import { stringText } from '../utils/constants/stringsText';
import AttendanceHistoryScreen from '../screens/AttendanceHistoryScreen';
import ViewAttendanceLogsScreen from '../screens/ViewAttendanceLogScreen/index';
import EditServiceRequests from '../screens/EditServiceRequests';
import ServiceRequestsScreen2 from '../screens/ServiceRequestScreens/ServiceRequestScreen2';
import LeavesDetailsScreen from '../screens/LeavesDetails';
import AddServiceRequests from '../screens/AddServiceRequests';
import EmplyeeTreeScreen from '../screens/EmplyeeTreeScreen';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
export const navigationRef = createNavigationContainerRef();

const NavigationDrawer = (props: any) => {
    const { navigation } = props;

    const [namedisplay, setNamedisplay] = useState<string | null>('');
    const [surnamedisplay, setSurnamedisplay] = useState<string | null>();
    const [empdisplay, setEmpisplay] = useState<string | null>();
    const [empImg, setEmpImg] = useState<string>();
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);
    const [logoutPopupVisibility, setLogoutPopupVisibility] = useState<boolean>(false);

    const logoutButtonClicked = (isVisible: boolean) => {
        setLogoutPopupVisibility(!isVisible);
    };

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    useEffect(() => {
        httpGet('api/user')
            .then(async (response: any) => {
                if (response !== null) {
                    setNamedisplay(JSON.parse(response).first_name);
                    setSurnamedisplay(JSON.parse(response).last_name);
                    setEmpisplay(JSON.parse(response).employee_id);
                    if (JSON.parse(response).profile_path !== null) {
                        setEmpImg(JSON.parse(response).profile_path);
                    }
                }
            })
            .catch((err) => {
                if (
                    err?.response?.data?.message !== undefined &&
                    err?.response?.data?.message !== null &&
                    err?.response?.data?.message !== ''
                ) {
                    errorHandlerClicked(
                        true,
                        err?.response?.data?.message
                    );
                } else {
                    errorHandlerClicked(
                        true,
                        `${stringText.SomethingWentwrong}`
                    );
                }
            });
    }, [NavigationDrawer]);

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
                        <RNImage source={{ uri: empImg }} style={styles.Img} />
                    </View>
                    <View style={styles.TextView}>
                        <RNText style={styles.textname}>
                            {namedisplay} {surnamedisplay}
                        </RNText>
                        <RNText style={styles.textname1}>
                            {stringText.EmpText} {empdisplay}
                        </RNText>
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
                        onPress={() => logoutButtonClicked(logoutPopupVisibility)}
                    >
                        <RNImage
                            source={require('../assets/Images/LogOutIcon.png')}
                            style={{ height: 24, width: 24, marginRight: 16 }}
                        />
                        <RNText style={styles.logOutText}>{stringText.LogoutText}</RNText>
                    </TouchableOpacity>
                </View>
                <ErrorHandlerPopup
                    visible={errorHandlerVisibility}
                    errorHandlerMessage={errorHandlerMessage}
                    errorHandlerClicked={errorHandlerClicked}
                />
                <LogoutPopup
                    visible={logoutPopupVisibility}
                    removeData={removeData}
                    navigation={navigation}
                    setLogoutPopupVisibility={setLogoutPopupVisibility}
                />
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
                headerTitleAlign: 'left',
                drawerItemStyle: {
                    backgroundColor: color.OFF_WHITE
                },
                headerTintColor: color.DARK_BLUE,
                headerTitleStyle: styles.headerStyles

            }}
            drawerContent={(props) => <CustomDrawerContent {...props} />}
        >

            <Drawer.Screen
                name="Dashboard"
                component={DashBoard}
                options={{
                    drawerIcon: ({ }) => (
                        <RNDrawer
                            source={require('../assets/Images/Dashboard.png')}
                        />
                    ),
                    drawerStyle: {
                        backgroundColor: color.OFF_WHITE,
                    },
                    drawerActiveTintColor: color.DARK_BLUE,
                    drawerInactiveTintColor: color.GREY_COLOR,
                    drawerLabelStyle: [{
                        fontSize: 14,
                        fontFamily: 'Poppins-Regular'
                    }, Platform.OS === 'ios' && { fontWeight: '400' }]
                }}
            />

            <Drawer.Screen
                name="Attendance"
                component={AttendanceNavigation}
                options={{
                    drawerIcon: ({ }) => (
                        <RNDrawer
                            source={require('../assets/Images/AttendanceIcon.png')}
                        />
                    ),
                    drawerStyle: {
                        backgroundColor: color.OFF_WHITE
                    },
                    drawerActiveTintColor: color.DARK_BLUE,
                    drawerInactiveTintColor: color.GREY_COLOR,
                    drawerLabelStyle: [{
                        fontSize: 14,
                        fontFamily: 'Poppins-Regular',
                    }, Platform.OS === 'ios' && { fontWeight: '400' }],
                    headerShown: false

                }}
            />
            <Drawer.Screen
                name="Food"
                component={FoodNavigation}
                options={{
                    drawerIcon: ({ }) => (
                        <RNDrawer
                            source={require('../assets/Images/fork.png')}
                        />
                    ),
                    headerShown: false,
                    drawerStyle: {
                        backgroundColor: color.OFF_WHITE
                    },
                    drawerActiveTintColor: color.DARK_BLUE,
                    drawerInactiveTintColor: color.GREY_COLOR,
                    drawerLabelStyle: [{
                        fontSize: 14,
                        fontFamily: 'Poppins-Regular'
                    }, Platform.OS === 'ios' && { fontWeight: '400' }]
                }}
            />
            <Drawer.Screen
                name="Service Requests"
                component={ServiceRequestsNavigation}
                options={{
                    drawerIcon: ({ }) => (
                        <RNDrawer
                            source={require('../assets/Images/fork.png')}
                        />
                    ),
                    headerShown: false,
                    drawerStyle: {
                        backgroundColor: color.OFF_WHITE
                    },
                    drawerActiveTintColor: color.DARK_BLUE,
                    drawerInactiveTintColor: color.GREY_COLOR,
                    drawerLabelStyle: [{
                        fontSize: 14,
                        fontFamily: 'Poppins-Regular'
                    }, Platform.OS === 'ios' && { fontWeight: '400' }]
                }}
            />
            <Drawer.Screen
                name="Service Requests 2"
                component={ServiceRequestsNavigation2}
                options={{
                    drawerIcon: ({ }) => (
                        <RNDrawer
                            source={require('../assets/Images/fork.png')}
                        />
                    ),
                    headerShown: false,
                    drawerStyle: {
                        backgroundColor: color.OFF_WHITE
                    },
                    drawerActiveTintColor: color.DARK_BLUE,
                    drawerInactiveTintColor: color.GREY_COLOR,
                    drawerLabelStyle: [{
                        fontSize: 14,
                        fontFamily: 'Poppins-Regular'
                    }, Platform.OS === 'ios' && { fontWeight: '400' }]
                }}
            />
            <Drawer.Screen
                name="Leaves Details"
                component={LeavesDetails}
                options={{
                    drawerIcon: ({ }) => (
                        <RNDrawer
                            source={require('../assets/Images/fork.png')}
                        />
                    ),
                    headerShown: false,
                    drawerStyle: {
                        backgroundColor: color.OFF_WHITE
                    },
                    drawerActiveTintColor: color.DARK_BLUE,
                    drawerInactiveTintColor: color.GREY_COLOR,
                    drawerLabelStyle: [{
                        fontSize: 14,
                        fontFamily: 'Poppins-Regular'
                    }, Platform.OS === 'ios' && { fontWeight: '400' }]
                }}
            />
             <Drawer.Screen
                name="Employee Tree Details"
                component={EmployeeTreeDetails}
                options={{
                    drawerIcon: ({ }) => (
                        <RNDrawer
                            source={require('../assets/Images/fork.png')}
                        />
                    ),
                    headerShown: false,
                    drawerStyle: {
                        backgroundColor: color.OFF_WHITE
                    },
                    drawerActiveTintColor: color.DARK_BLUE,
                    drawerInactiveTintColor: color.GREY_COLOR,
                    drawerLabelStyle: [{
                        fontSize: 14,
                        fontFamily: 'Poppins-Regular'
                    }, Platform.OS === 'ios' && { fontWeight: '400' }]
                }}
            />
        </Drawer.Navigator>
    );
};

const Navigation = (navigation: any) => {
    return (
        <NavigationContainer independent={true} ref={navigationRef}>
            <Stack.Navigator initialRouteName="Login"
                screenOptions={{
                    orientation: 'portrait'
                }}
            >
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
                    ),
                    headerTitleStyle: styles.headerStyles,
                    headerBackVisible: false,
                    headerTitle: props => (
                        <View style={{ flex: 1, flexDirection: "row" }}>
                            <RNText style={styles.headerStyles}>Food Menu</RNText>
                        </View>
                    ),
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
                    headerTitleStyle: styles.headerStyles,
                    headerTitleAlign: 'left',
                    headerStyle: { backgroundColor: color.WHITE },
                    headerBackVisible: false,
                    headerTitle: props => (
                        <View style={{ flex: 1, flexDirection: "row" }}>
                            <RNText style={styles.headerStyles}>History</RNText>
                        </View>
                    ),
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
                    headerTitleStyle: styles.headerStyles,
                    headerTitleAlign: 'left',
                    headerStyle: { backgroundColor: color.WHITE },
                    headerBackVisible: false,
                    headerTitle: props => (
                        <View style={{ flex: 1, flexDirection: "row" }}>
                            <RNText style={styles.headerStyles}>Dinner Order</RNText>
                        </View>
                    ),
                }}
            />
        </Stack.Navigator>
    );
};

const AttendanceNavigation = (props: any) => {
    const { navigation } = props;
    return (
        <Stack.Navigator
            initialRouteName='Attendance'
        >
            <Stack.Screen
                name='Daily Attendance'
                component={Attendance}
                options={{
                    headerRight: () => (
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Attendance History')}
                        >
                            <MaterialCommunityIcons
                                name="history"
                                color={color.DARK_BLUE}
                                size={24}
                            />
                        </TouchableOpacity>
                    ),
                    headerLeft: () => (
                        <TouchableOpacity
                            onPress={() => navigation.openDrawer()}
                            style={{ marginRight: 24 }}
                        >
                            <Entypo name="menu" color={color.DARK_BLUE} size={24} />
                        </TouchableOpacity>
                    ),
                    headerTitleStyle: styles.headerStyles,
                    headerTitleAlign: 'left',
                    headerBackVisible: false,
                    headerTitle: props => (
                        <View style={{ flex: 1, flexDirection: "row" }}>
                            <RNText style={styles.headerStyles}>Daily Attendance</RNText>
                        </View>
                    ),
                }}
            />
            <Stack.Screen
                name='Attendance History'
                component={AttendanceHistoryScreen}
                options={{
                    headerLeft: () => (
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Daily Attendance')}
                            style={{ marginRight: 24 }}
                        >
                            <Entypo
                                name="chevron-left"
                                color={color.DARK_BLUE}
                                size={24}
                            />
                        </TouchableOpacity>
                    ),
                    headerTitleStyle: styles.headerStyles,
                    headerTitleAlign: 'left',
                    headerBackVisible: false,
                    headerTitle: props => (
                        <View style={{ flex: 1, flexDirection: "row" }}>
                            <RNText style={styles.headerStyles}>Attendance History</RNText>
                        </View>
                    ),
                }}
            />
            <Stack.Screen
                name='Attendance Logs'
                component={ViewAttendanceLogsScreen}
                options={{
                    headerLeft: () => (
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Attendance History')}
                            style={{ marginRight: 24 }}
                        >
                            <Entypo
                                name="chevron-left"
                                color={color.DARK_BLUE}
                                size={24}
                            />
                        </TouchableOpacity>
                    ),
                    headerTitleStyle: styles.headerStyles,
                    headerTitleAlign: 'left',
                    headerBackVisible: false,
                    headerTitle: props => (
                        <View style={{ flex: 1, flexDirection: "row" }}>
                            <RNText style={styles.headerStyles}>Attendance Logs</RNText>
                        </View>
                    ),
                }}
            />
        </Stack.Navigator>
    )
};


const ServiceRequestsNavigation = (props: any) => {
    const { navigation } = props;

    return (
        <Stack.Navigator>
            <Stack.Screen
                name="Service Requests Screen"
                component={ServiceRequests}
                options={{
                    headerTitleAlign: 'left',
                    headerShadowVisible: true,
                    headerLeft: () => (
                        <TouchableOpacity
                            onPress={() => navigation.openDrawer()}
                            style={{ marginRight: 24 }}
                        >
                            <Entypo name="menu" color={color.DARK_BLUE} size={24} />
                        </TouchableOpacity>
                    ),
                    headerTitleStyle: styles.headerStyles,
                    headerBackVisible: false,
                    headerTitle: props => (
                        <View style={{ flex: 1, flexDirection: "row" }}>
                            <RNText style={styles.headerStyles}>Service Requests</RNText>
                        </View>
                    ),
                }}
            />
            <Stack.Screen
                name="Edit Service Requests"
                component={EditServiceRequests}
                options={{
                    headerShown: true,
                    headerLeft: () => (
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Service Requests Screen')}
                            style={{ marginVertical: 10, marginRight: 20 }}
                        >
                            <Entypo
                                name="chevron-left"
                                color={color.DARK_BLUE}
                                size={24}
                            />
                        </TouchableOpacity>
                    ),
                    headerTitleStyle: styles.headerStyles,
                    headerTitleAlign: 'left',
                    headerStyle: { backgroundColor: color.WHITE },
                    headerBackVisible: false,
                    headerTitle: props => (
                        <View style={{ flex: 1, flexDirection: "row" }}>
                            <RNText style={styles.headerStyles}>Edit Service Requests</RNText>
                        </View>
                    ),
                }}
            />
            <Stack.Screen
                name="Add Service Requests"
                component={AddServiceRequests}
                options={{
                    headerShown: true,
                    headerLeft: () => (
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Service Requests Screen')}
                            style={{ marginVertical: 10, marginRight: 20 }}
                        >
                            <Entypo
                                name="chevron-left"
                                color={color.DARK_BLUE}
                                size={24}
                            />
                        </TouchableOpacity>
                    ),
                    headerTitleStyle: styles.headerStyles,
                    headerTitleAlign: 'left',
                    headerStyle: { backgroundColor: color.WHITE },
                    headerBackVisible: false,
                    headerTitle: props => (
                        <View style={{ flex: 1, flexDirection: "row" }}>
                            <RNText style={styles.headerStyles}>Add Service Requests</RNText>
                        </View>
                    ),
                }}
            />
        </Stack.Navigator>
    );
};


const ServiceRequestsNavigation2 = (props: any) => {
    const { navigation } = props;

    return (
        <Stack.Navigator>
            <Stack.Screen
                name="Service Requests Screen"
                component={ServiceRequestsScreen2}
                options={{
                    headerTitleAlign: 'left',
                    headerShadowVisible: true,
                    headerLeft: () => (
                        <TouchableOpacity
                            onPress={() => navigation.openDrawer()}
                            style={{ marginRight: 24 }}
                        >
                            <Entypo name="menu" color={color.DARK_BLUE} size={24} />
                        </TouchableOpacity>
                    ),
                    headerTitleStyle: styles.headerStyles,
                    headerBackVisible: false,
                    headerTitle: props => (
                        <View style={{ flex: 1, flexDirection: "row" }}>
                            <RNText style={styles.headerStyles}>Service Requests</RNText>
                        </View>
                    ),
                }}
            />
              <Stack.Screen
                name="Edit Service Requests"
                component={EditServiceRequests}
                options={{
                    headerShown: true,
                    headerLeft: () => (
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Service Requests Screen')}
                            style={{ marginVertical: 10, marginRight: 20 }}
                        >
                            <Entypo
                                name="chevron-left"
                                color={color.DARK_BLUE}
                                size={24}
                            />
                        </TouchableOpacity>
                    ),
                    headerTitleStyle: styles.headerStyles,
                    headerTitleAlign: 'left',
                    headerStyle: { backgroundColor: color.WHITE },
                    headerBackVisible: false,
                    headerTitle: props => (
                        <View style={{ flex: 1, flexDirection: "row" }}>
                            <RNText style={styles.headerStyles}>Edit Service Requests</RNText>
                        </View>
                    ),
                }}
            />
            <Stack.Screen
                name="Add Service Requests"
                component={AddServiceRequests}
                options={{
                    headerShown: true,
                    headerLeft: () => (
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Service Requests Screen')}
                            style={{ marginVertical: 10, marginRight: 20 }}
                        >
                            <Entypo
                                name="chevron-left"
                                color={color.DARK_BLUE}
                                size={24}
                            />
                        </TouchableOpacity>
                    ),
                    headerTitleStyle: styles.headerStyles,
                    headerTitleAlign: 'left',
                    headerStyle: { backgroundColor: color.WHITE },
                    headerBackVisible: false,
                    headerTitle: props => (
                        <View style={{ flex: 1, flexDirection: "row" }}>
                            <RNText style={styles.headerStyles}>Add Service Requests</RNText>
                        </View>
                    ),
                }}
            />
        </Stack.Navigator>
    );
};
const LeavesDetails = (props: any) => {
    const { navigation } = props;

    return (
        <Stack.Navigator>
            <Stack.Screen
                name="Leaves Details"
                component={LeavesDetailsScreen}
                options={{
                    headerTitleAlign: 'left',
                    headerShadowVisible: true,
                    headerLeft: () => (
                        <TouchableOpacity
                            onPress={() => navigation.openDrawer()}
                            style={{ marginRight: 24 }}
                        >
                            <Entypo name="menu" color={color.DARK_BLUE} size={24} />
                        </TouchableOpacity>
                    ),
                    headerTitleStyle: styles.headerStyles,
                    headerBackVisible: false,
                    headerTitle: props => (
                        <View style={{ flex: 1, flexDirection: "row" }}>
                            <RNText style={styles.headerStyles}>Leaves Details</RNText>
                        </View>
                    ),
                }}
            />
        </Stack.Navigator>
    );
};
const EmployeeTreeDetails = (props: any) => {
    const { navigation } = props;

    return (
        <Stack.Navigator>
            <Stack.Screen
                name="Employee Tree Details"
                component={EmplyeeTreeScreen}
                options={{
                    headerTitleAlign: 'left',
                    headerShadowVisible: true,
                    headerLeft: () => (
                        <TouchableOpacity
                            onPress={() => navigation.openDrawer()}
                            style={{ marginRight: 24 }}
                        >
                            <Entypo name="menu" color={color.DARK_BLUE} size={24} />
                        </TouchableOpacity>
                    ),
                    headerTitleStyle: styles.headerStyles,
                    headerBackVisible: false,
                    headerTitle: props => (
                        <View style={{ flex: 1, flexDirection: "row" }}>
                            <RNText style={styles.headerStyles}>Employee Tree Details</RNText>
                        </View>
                    ),
                }}
            />
        </Stack.Navigator>
    );
};
export default Navigation;

