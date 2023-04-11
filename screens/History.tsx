import React, { useEffect, useState } from 'react';
import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import DatePicker from 'react-native-date-picker';
import moment from 'moment';
import { httpGet, httpPost } from '../utils/http';
import Spinner from '../component/Loader';
import { Table, Row, Rows } from 'react-native-table-component';
import ErrorHandlerPopup from '../component/ErrorHandlerPopup';

const History = () => {
    const [datesearch, setDateSearch] = useState(new Date());
    const [datelast, setDateLast] = useState(new Date());
    const [opensearch, setOpenSearch] = useState(false);
    const [openlast, setOpenlast] = useState(false);
    const [fetching, setFetching] = useState(false);
    const [tableData, setTableData] = useState<any>();
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] =
        useState<boolean>(false);
    const [todaydate, setTodaydate] = useState(new Date());

    useEffect(() => {
        LoadHistory();
    }, []);

    useEffect(() => {
        LoadHistory();
    }, [datesearch, datelast]);

    const LoadHistory = () => {
        if (datesearch?.valueOf() > datelast?.valueOf()) {
            errorHandlerClicked(
                true,
                'Please select the date in correct range.'
            );
        } else {
            setFetching(true);
            httpGet(
                `/api/food_order_history?order_type=2&from_date=${moment(
                    datesearch
                ).format('YYYY-MM-DD')}&to_date=${moment(datelast).format(
                    'YYYY-MM-DD'
                )}`
            )
                .then((response: any) => {
                    const tableColumn: Array<any> = [];
                    JSON.parse(response)?.data?.map(
                        (item: any, index: number) => {
                            const tempDate = item?.order_date
                                ?.split(' ')?.[0]
                                ?.split('-');
                            const date = `${tempDate?.[2]}/${tempDate?.[1]}/${tempDate?.[0]}`;
                            const innerItem = [
                                date,
                                getOrderIdViewCell(
                                    todaydate,
                                    date,
                                    item?.id,
                                    item?.status
                                ),
                                getOrderStatusViewCell(item?.status)
                            ];
                            console.log(
                                'innerItem',
                                JSON.parse(response)?.data
                            );
                            tableColumn?.push(innerItem);
                        }
                    );

                    const tableData = {
                        tableHead: ['Date', 'Order ID', 'Status'],
                        tableData: tableColumn
                    };
                    setTableData(tableData);
                    setFetching(false);
                })
                .catch((err) => {
                    setFetching(false);
                    if (
                        err?.response?.data?.message !== undefined &&
                        err?.response?.data?.message !== null &&
                        err?.response?.data?.message !== ''
                    ) {
                        errorHandlerClicked(true, err?.response?.data?.message);
                    } else {
                        errorHandlerClicked(
                            true,
                            'Something went wrong. Please try again later.'
                        );
                    }
                });
        }
    };

    const getOrderIdViewCell = (
        todaydate: any,
        date: any,
        id: any,
        status: string
    ) => {
        var todayDate = moment(todaydate).format('DD/MM/YYYY');

        return (
            <View
                style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'row'
                }}
            >
                <Text style={styles.text}>{id}</Text>
                {todayDate === date && status !== 'Cancelled' && (
                    <TouchableOpacity
                        onPress={() => cancelOrderButtonFunction()}
                        style={{ position: 'absolute', right: 10 }}
                    >
                        <Image
                            source={require('../Images/CancelIcon.png')}
                            style={{
                                height: 15,
                                width: 15,
                                resizeMode: 'stretch'
                            }}
                        />
                    </TouchableOpacity>
                )}
            </View>
        );
    };

    const getOrderStatusViewCell = (status: string) => {
        return (
            <View
                style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'row'
                }}
            >
                <Text
                    style={[
                        styles.text,
                        status === 'Cancelled'
                            ? { color: 'red' }
                            : { color: 'green' }
                    ]}
                >
                    {status}
                </Text>
            </View>
        );
    };

    const cancelOrderButtonFunction = () => {
        var todayDate = moment(todaydate).format('DD/MM/YYYY');
        setFetching(true);
        const findOrderId = async () => {
            await tableData?.tableData?.map((ele: any) => {
                if (ele[0] === todayDate) {
                    const payload = {
                        food_order_id: `${ele[1]}`
                    };
                    httpPost('/api/cancel_food_order/', payload)
                        .then(async (res: any) => {
                            const response = JSON.parse(res);
                            LoadHistory();
                            setFetching(false);
                        })
                        .catch((err) => {
                            setFetching(false);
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
                                    'Something went wrong. Please try again later.'
                                );
                            }
                        });
                }
            });
        };
        findOrderId();
    };

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    return (
        <SafeAreaView style={styles.mainView}>
            <ScrollView>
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
                    <View style={styles.TextImg1}>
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
                        setOpenSearch(false);
                        setDateSearch(date);
                    }}
                    onCancel={() => {
                        setOpenSearch(false);
                    }}
                    mode="date"
                />
                <DatePicker
                    modal
                    open={openlast}
                    date={datelast}
                    onConfirm={(date) => {
                        setOpenlast(false);
                        setDateLast(date);
                    }}
                    onCancel={() => {
                        setOpenlast(false);
                    }}
                    mode="date"
                />
                {tableData?.tableData?.length > 0 ? (
                    <View style={{ marginTop: 20, marginHorizontal: 20 }}>
                        <Table
                            borderStyle={{
                                borderWidth: 1,
                                borderColor: '#193C6C'
                            }}
                        >
                            <Row
                                data={tableData.tableHead}
                                style={styles.head}
                                textStyle={styles.headText}
                            />
                            <Rows
                                data={tableData.tableData}
                                style={{}}
                                textStyle={styles.text}
                            />
                        </Table>
                    </View>
                ) : (
                    !fetching && (
                        <View
                            style={{
                                flex: 1,
                                marginHorizontal: 16,
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}
                        >
                            <Text
                                style={{
                                    color: '#000',
                                    fontSize: 14,
                                    fontWeight: '400',
                                    fontFamily: 'Poppins-Regular'
                                }}
                            >
                                No Data Available
                            </Text>
                        </View>
                    )
                )}
                <Spinner animating={fetching} />
                <ErrorHandlerPopup
                    visible={errorHandlerVisibility}
                    errorHandlerMessage={errorHandlerMessage}
                    errorHandlerClicked={errorHandlerClicked}
                />
            </ScrollView>
        </SafeAreaView>
    );
};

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
        color: '#2F2F2F',
        fontFamily: 'Poppins-Regular'
    },
    TextImg: {
        flexDirection: 'row',
        justifyContent: 'space-around'
    },
    ButtonImg: {
        flexDirection: 'row',
        justifyContent: 'space-around'
    },
    TextImg1: {
        flexDirection: 'row',
        justifyContent: 'space-around'
    },
    textOrder: {
        margin: 16,
        color: '#2F2F2F',
        fontSize: 14,
        fontWeight: '600',
        fontFamily: 'Poppins-Regular'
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
        fontWeight: '400',
        fontFamily: 'Poppins-Regular'
    },
    textHead: {
        fontWeight: '400',
        fontSize: 12,
        color: '#2F2F2F',
        textAlign: 'center'
    },
    rowStyle: {
        borderBottomWidth: 1,
        borderColor: 'red'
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
        borderBottomColor: 'black'
    },
    headerLunch: {
        fontWeight: '400',
        fontSize: 12,
        color: '#2F2F2F',
        textAlign: 'center'
    },
    head: {
        height: 44,
        backgroundColor: '#fff'
    },
    headText: {
        fontWeight: '900',
        fontSize: 14,
        color: '#2F2F2F',
        textAlign: 'center',
        fontFamily: 'Poppins-Regular'
    },
    text: {
        fontWeight: '400',
        fontSize: 12,
        color: '#2F2F2F',
        textAlign: 'center',
        fontFamily: 'Poppins-Regular',
        margin: 12
    }
});

export default History;
