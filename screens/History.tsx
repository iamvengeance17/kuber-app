import React, { useState } from "react";
import { Alert, FlatList, Image, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { DataTable } from 'react-native-paper';
import DatePicker from 'react-native-date-picker';
import moment from "moment";
import { httpGet } from "../utils/http";
import Spinner from "../component/Loader";

const History = () => {

    const [datesearch, setDateSearch] = useState(new Date())
    const [datelast, setDateLast] = useState(new Date())
    const [opensearch, setOpenSearch] = useState(false)
    const [openlast, setOpenlast] = useState(false)
    const [history, setHistory] = useState();
    const [fetching, setFetching] = useState(false)

    let ListviewRef;

    const LoadHistory = () => {
        setFetching(true)
        httpGet(`/api/food_order_history?order_type=2&from_date=${moment(datesearch).format("YYYY-MM-DD")}&to_date=${moment(datelast).format("YYYY-MM-DD")}`)
            .then((response: any) => {
                setHistory(JSON.parse(response).data)
                setFetching(false)
                console.log(JSON.parse(response).data);

            }).catch((err) => {
                setFetching(false)
                Alert.alert("Something went wrong")
            })
    }

    const renderTable = (itemData: any, index: number) => {

        return (
            <DataTable>
                <DataTable.Row style={styles.rowStyle}>
                    <DataTable.Cell style={{ borderRightWidth:1, borderColor:'black', alignItems:'center'}} textStyle={{textAlign:'center'}}>{itemData.order_date}</DataTable.Cell>
                    {/* <DataTable.Cell textStyle={{textAlign:'center'}} >{itemData.id}</DataTable.Cell> */}
                </DataTable.Row>
            </DataTable>
        )
    }

    return (
        <SafeAreaView style={styles.mainView}>
            <Text style={styles.textOrder}>Dinner Order History</Text>
            <View style={styles.textOrder}>
                <Text style={styles.textK}>Order date</Text>
            </View>
            <View style={styles.ButtonImg}>
                <View style={styles.TextImg}>
                    <TextInput
                        value={`${moment(datesearch).format('DD/MM/YYYY')}`}
                        placeholder="Search date"
                        textAlign="center"
                        style={styles.inputText}
                        onPressIn={() => setOpenSearch(true)}
                    />
                    <TouchableOpacity
                        onPress={() => setOpenSearch(true)}
                        style={styles.ImgView}
                    >
                        <Image
                            source={require('../Images/calender.png')}
                            style={styles.calenderView}
                        />
                    </TouchableOpacity>
                </View>
                <View
                    style={styles.TextImg1}
                >
                    <TextInput
                        value={`${moment(datelast).format('DD/MM/YYYY')}`}
                        placeholder="Last Date"
                        textAlign="center"
                        style={styles.inputText}
                        onPressIn={() => setOpenlast(true)}
                    />
                    <TouchableOpacity
                        onPress={() => setOpenlast(true)}
                        style={styles.ImgView}
                    >
                        <Image
                            source={require('../Images/calender.png')}
                            style={styles.calenderView}
                        />
                    </TouchableOpacity>
                </View>
            </View>
            <DatePicker
                modal
                open={opensearch}
                date={datesearch}
                onConfirm={(date) => {
                    setOpenSearch(false)
                    setDateSearch(date)
                }}
                onCancel={() => {
                    setOpenSearch(false)
                }}
                mode='date'
            />
            <DatePicker
                modal
                open={openlast}
                date={datelast}
                onConfirm={(date) => {
                    setOpenlast(false)
                    setDateLast(date)
                    LoadHistory()
                }}
                onCancel={() => {
                    setOpenlast(false)
                }}
                mode='date'
            />
            {
                history?.length > 0 &&
                <View
                style={styles.tableView}
            >
                <DataTable
                >
                    <DataTable.Header
                        style={styles.headerView}
                    >
                        <DataTable.Title
                        style={{ borderRightWidth:1, borderColor:'black'}}
                            textStyle={styles.headerLunch}
                        >Date</DataTable.Title>
                        <DataTable.Title
                            textStyle={styles.textHead}
                        >Order ID</DataTable.Title>
                    </DataTable.Header>
                </DataTable>
                <FlatList
                    renderItem={({ item, index }) => renderTable(item, index)}
                    data={history}

                    keyExtractor={(history: any) => history.id}
                />
            </View>
            }
            {/* <View
                style={styles.tableView}
            >
                <DataTable
                >
                    <DataTable.Header
                        style={styles.headerView}
                    >
                        <DataTable.Title
                            textStyle={styles.headerLunch}
                        >Date</DataTable.Title>
                        <DataTable.Title
                            textStyle={styles.textHead}
                        >Order ID</DataTable.Title>
                    </DataTable.Header>
                </DataTable>
                <FlatList
                    renderItem={({ item, index }) => renderTable(item, index)}
                    data={history}

                    keyExtractor={(history: any) => history.id}
                />
            </View> */}
            <Spinner animating={fetching} />
        </SafeAreaView>

    )
}

const styles = StyleSheet.create({
    mainView: {
        backgroundColor: '#F8F8F8',
        flex: 1
    },
    containerView: {
        flexDirection: 'row'
    },
    calenderView: {
        flex: 1,
        alignSelf: 'center',
        justifyContent: 'center',
        padding: 10,
        height: 18,
        width: 20,
        resizeMode: 'contain'
    },
    inputText: {
        borderWidth: 1,
        borderColor: '#193C6D',
        width: 99,
        height: 39,
        borderRadius: 5,
        backgroundColor: '#ffffff',
        fontWeight: '400',
        fontSize: 12,
        color:'#2F2F2F'
    },
    TextImg: {
        flexDirection: 'row',
        justifyContent: 'space-around'
    },
    ButtonImg: {
        flexDirection: 'row',
        justifyContent:'space-around'
       

    },
    TextImg1: {
        flexDirection: 'row',
        justifyContent: 'space-around'
    },
    textOrder: {
        margin: 16,
        color: '#2F2F2F',
        fontSize: 14,
        fontWeight:'bold',
        fontFamily:'Poppins'
    },
    tableView: {
        margin: 20,
        backgroundColor: 'white',
        borderWidth: 1
    },
    ImgView: {
        padding: 10,
        borderWidth: 1,
        borderColor: '#193C6D',
        marginLeft: 5,
        height: 39,
        width: 39,
        borderRadius: 5
    },
    textK: {
        color: '#2F2F2F',
        fontSize: 14,
        fontWeight:'400',
        fontFamily:'Poppins'

    },
    textHead: {
        fontWeight: '400',
        fontSize: 12,
        color:'#2F2F2F',
        textAlign:'center'
    },
    rowStyle: {
        borderBottomWidth: 1,
        borderColor:'red'

    },
    searchButton: {
        display: 'flex',
        marginBottom: 10,
        borderWidth: 2,
        width: 200,
        height: 50,
        backgroundColor: '#193C6D',
        alignSelf: 'center',
        borderColor: 'white',
        borderRadius: 15,
        justifyContent: 'center'
    },
    searchText: {
        color: 'white',
        alignContent: 'center',
        alignSelf: 'center'
    },
    headerView: {
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: 'black',
    },
    headerLunch: {
        fontWeight: '400',
        fontSize: 12,
        color:'#2F2F2F',
        textAlign:'center'
    }
})

export default History;