import React, { useEffect, useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    ImageBackground,
    Alert
} from 'react-native';
import { DataTable } from 'react-native-paper';
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { httpGet } from "../utils/http";
import Spinner from "../component/Loader";
import { FlatList } from 'react-native-gesture-handler';

const Food = (props: any) => {
    const { navigation } = props
    const [fetching, setFetching] = useState(false)
    const [data, setData] = useState();
    const [dataDinner, setDataDinner] = useState();
    let ListviewRef;

    useEffect(() => {
        setFetching(true)
        httpGet('/api/food_menu?from_date=2023-03-20&to_date=2023-03-20')
            .then((response: any) => {
                setData(JSON.parse(response).data[0].menu_launch.split(", "));
                setDataDinner(JSON.parse(response).data[0].menu_dinner.split(", "))
                setFetching(false)
            }).catch(() => {
                Alert.alert("Something went wrong")
                setFetching(false)
            })
    }, [])

    const GoToOrder = () => {
        navigation.navigate('PlaceOrder')
    }

    const [dateArray, setDateArray] = useState<Date>(new Date());

    const renderItemLunch = (itemData: any) => {

        return (
            <View>
                <DataTable>
                    <DataTable.Row
                        style={styles.rowStyle}
                    >
                        <DataTable.Cell>{itemData}</DataTable.Cell>
                    </DataTable.Row>

                </DataTable>
            </View>
        )
    }

    const renderItemDinner = (itemData: any) => {

        return (
            <View>
                <DataTable>
                    <DataTable.Row
                        style={styles.rowStyle}
                    >
                        <DataTable.Cell>{itemData}</DataTable.Cell>
                    </DataTable.Row>

                </DataTable>
            </View>
        )
    }

    const dayIncreament = () => {
        var dataI = dateArray;
        var i = dataI.valueOf() + 86400000;
        dataI = new Date(i);
        setDateArray(dataI)
        // console.log(dataI)
    }

    const dayDecreament = () => {
        var dataI = dateArray;
        var i = dataI.valueOf() - 86400000;
        dataI = new Date(i);
        setDateArray(dataI)
        // console.log(dataI)
    }

    const dateArraySplit = dateArray?.toDateString()?.split(' ')

    const getFullDayName = (day: string) => {
        var dayString: string = ''
        if (day === 'Mon') {
            dayString = "Monday"
        } else if (day === 'Tue') {
            dayString = "Tuesday"
        } else if (day === 'Wed') {
            dayString = "Wednesday"
        } else if (day === 'Thu') {
            dayString = "Thursday"
        } else if (day === 'Fri') {
            dayString = "Friday"
        } else if (day === 'Sat') {
            dayString = "Saturday"
        } else if (day === 'Sun') {
            dayString = "Sunday"
        }
        return dayString
    }

    const getFullMonthName = (month: string) => {
        var monthString: string = ''
        if (month === 'Jan') {
            monthString = 'January'
        } else if (month === 'Feb') {
            monthString = 'February'
        } else if (month === 'Mar') {
            monthString = 'March'
        } else if (month === 'Apr') {
            monthString = 'April'
        } else if (month === 'May') {
            monthString = 'May'
        } else if (month === 'Jun') {
            monthString = 'June'
        } else if (month === 'Jul') {
            monthString = 'July'
        } else if (month === 'Aug') {
            monthString = 'August'
        } else if (month === 'Sep') {
            monthString = 'September'
        } else if (month === 'Oct') {
            monthString = 'October'
        } else if (month === 'Nov') {
            monthString = 'Novembar'
        } else if (month === 'Dec') {
            monthString = 'December'
        }
        return monthString
    }

    return (
        <SafeAreaView>
            <ScrollView>

                <View style={{ backgroundColor: '#fff', flexDirection: 'row', paddingVertical: 21 }}>
                    <TouchableOpacity
                        onPress={() => { dayDecreament() }} style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                        <MaterialCommunityIcons name="chevron-left" color={'#58B99D'} size={30} />
                    </TouchableOpacity>
                    <View style={{ flex: 4, alignItems: 'center', justifyContent: 'center' }}>
                        <Text style={{ color: '#2F2F2F', fontSize: 18 }} >{getFullDayName(dateArraySplit?.[0])}</Text>
                        <View style={{ flexDirection: 'row', marginTop: 7 }}>
                            <Text style={{ color: '#9D9D9D', fontSize: 14 }} >{getFullMonthName(dateArraySplit?.[1])} </Text>
                            <Text style={{ color: '#9D9D9D', fontSize: 14 }} >{dateArraySplit?.[2]}, </Text>
                            <Text style={{ color: '#9D9D9D', fontSize: 14 }} >{dateArraySplit?.[3]}</Text>
                        </View>
                    </View>
                    <TouchableOpacity onPress={() => { dayIncreament() }} style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                        <MaterialCommunityIcons name="chevron-right" color={'#58B99D'} size={30} />
                    </TouchableOpacity>
                </View>


                <View
                    style={styles.tableView}
                >
                    <DataTable>
                        <DataTable.Header
                            style={styles.headerView}
                        >
                            <DataTable.Title
                                textStyle={styles.headerLunch}
                            >Lunch</DataTable.Title>
                        </DataTable.Header>
                        <FlatList
                            renderItem={({ item }) => renderItemLunch(item)}
                            data={data}
                            ref={(ref) => { ListviewRef = ref; }}
                            keyExtractor={(item: any) => item.id}
                        />
                    </DataTable>

                </View>

                <View
                    style={styles.tableView}
                >
                    <DataTable>
                        <DataTable.Header
                            style={styles.headerDinnerView}
                        >
                            <DataTable.Title
                                textStyle={styles.headerDinner}
                            >Dinner</DataTable.Title>
                        </DataTable.Header>
                        <FlatList
                            renderItem={({ item }) => renderItemDinner(item)}
                            data={dataDinner}
                            ref={(ref) => { ListviewRef = ref; }}
                            keyExtractor={(item: any) => item.id}
                        />
                    </DataTable>
                </View>
            </ScrollView>

            <TouchableOpacity
                style={styles.ButtonView}
                onPress={() => GoToOrder()}
            >
                <ImageBackground
                    source={require('../Images/plusButton.png')}
                    style={styles.ImgButton}
                >
                    <Text
                        style={styles.TextButton}
                    >Tap to order</Text>
                </ImageBackground>
            </TouchableOpacity>

        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    tableView: {
        margin: 20,
        backgroundColor: 'white',
        borderWidth: 2
    },
    headerView: {
        backgroundColor: '#FFDFAC',
        borderBottomWidth: 2,
        borderBottomColor: 'black'
    },
    headerLunch: {
        fontWeight: '400',
        fontSize: 20
    },
    headerDinner: {
        fontWeight: '400',
        fontSize: 20
    },
    headerDinnerView: {
        backgroundColor: '#BFDAFF',
        borderBottomColor: 'black',
        borderBottomWidth: 2
    },
    ButtonView: {
        width: 60,
        position: 'absolute',
        right: 20,
        bottom: 20
    },
    ImgButton: {
        height: 60,
        width: 60,
        resizeMode: 'cover'
    },
    TextButton: {
        color: 'white',
        fontSize: 15,
        textAlign: 'center',
        fontWeight: '400',
        height: 60,
        width: 60,
        marginTop: 10
    },
    imgHistory: {
        height: 20,
        width: 20,
        borderWidth: 1,
        borderColor: 'red',
    },
    rowStyle: {
        borderBottomWidth: -2
    }
})

export default Food;