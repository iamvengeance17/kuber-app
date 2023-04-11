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
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { httpGet } from '../utils/http';
import Spinner from '../component/Loader';
import { FlatList } from 'react-native-gesture-handler';
import moment from 'moment';
import { Image } from 'react-native';
import ErrorHandlerPopup from '../component/ErrorHandlerPopup';
import LinearGradient from 'react-native-linear-gradient';

const Food = (props: any) => {
    const { navigation } = props;
    const [fetching, setFetching] = useState(false);
    const [datalunch, setDataLunch] = useState([]);
    const [dataDinner, setDataDinner] = useState([]);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] =
        useState<boolean>(false);

    let ListviewRef;

    const [dateArray, setDateArray] = useState<Date>(new Date());

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    useEffect(() => {
        setFetching(true);
        if (dateArray !== undefined) {
            httpGet(
                `/api/food_menu?from_date=${moment(dateArray).format(
                    'YYYY-MM-DD'
                )}&to_date=${moment(dateArray).format('YYYY-MM-DD')}`
            )
                .then((response: any) => {
                    const LunchData =
                        JSON.parse(response)?.data?.[0]?.menu_launch.split(',');

                    const trimedLunchData = LunchData?.map((strLunch: string) =>
                        strLunch.trim()
                    );

                    const DinnerData =
                        JSON.parse(response)?.data?.[0]?.menu_launch?.split(
                            ','
                        );

                    const trimedDinnerData = DinnerData?.map(
                        (strDinner: string) => strDinner.trim()
                    );

                    setDataLunch(trimedLunchData);
                    setDataDinner(trimedDinnerData);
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
    }, [dateArray]);

    const GoToOrder = () => {
        navigation.navigate('Dinner Order');
    };

    const renderItemLunch = (itemData: any) => {
        return (
            <View>
                <DataTable>
                    <DataTable.Row style={styles.rowStyle}>
                        <DataTable.Cell
                            textStyle={{
                                fontFamily: 'Poppins-Regular',
                                fontWeight: '400',
                                fontSize: 14,
                                textTransform: 'capitalize',
                                color: 'white'
                            }}
                        >
                            {itemData}
                        </DataTable.Cell>
                    </DataTable.Row>
                </DataTable>
            </View>
        );
    };

    const renderItemDinner = (itemData: any) => {
        return (
            <View>
                <DataTable>
                    <DataTable.Row style={styles.rowStyle}>
                        <DataTable.Cell
                            textStyle={{
                                fontFamily: 'Poppins-Regular',
                                fontWeight: '400',
                                fontSize: 14,
                                textTransform: 'capitalize',
                                color: 'white'
                            }}
                        >
                            {itemData}
                        </DataTable.Cell>
                    </DataTable.Row>
                </DataTable>
            </View>
        );
    };

    const dayIncreament = () => {
        var dataI = dateArray;
        var i = dataI.valueOf() + 86400000;
        dataI = new Date(i);
        setDateArray(dataI);
    };

    const dayDecreament = () => {
        var dataI = dateArray;
        var i = dataI.valueOf() - 86400000;
        dataI = new Date(i);
        setDateArray(dataI);
    };

    const dateArraySplit = dateArray?.toDateString()?.split(' ');

    const getFullDayName = (day: string) => {
        var dayString: string = '';
        if (day === 'Mon') {
            dayString = 'Monday';
        } else if (day === 'Tue') {
            dayString = 'Tuesday';
        } else if (day === 'Wed') {
            dayString = 'Wednesday';
        } else if (day === 'Thu') {
            dayString = 'Thursday';
        } else if (day === 'Fri') {
            dayString = 'Friday';
        } else if (day === 'Sat') {
            dayString = 'Saturday';
        } else if (day === 'Sun') {
            dayString = 'Sunday';
        }
        return dayString;
    };

    const getFullMonthName = (month: string) => {
        var monthString: string = '';
        if (month === 'Jan') {
            monthString = 'January';
        } else if (month === 'Feb') {
            monthString = 'February';
        } else if (month === 'Mar') {
            monthString = 'March';
        } else if (month === 'Apr') {
            monthString = 'April';
        } else if (month === 'May') {
            monthString = 'May';
        } else if (month === 'Jun') {
            monthString = 'June';
        } else if (month === 'Jul') {
            monthString = 'July';
        } else if (month === 'Aug') {
            monthString = 'August';
        } else if (month === 'Sep') {
            monthString = 'September';
        } else if (month === 'Oct') {
            monthString = 'October';
        } else if (month === 'Nov') {
            monthString = 'Novembar';
        } else if (month === 'Dec') {
            monthString = 'December';
        }
        return monthString;
    };

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                <View
                    style={{
                        backgroundColor: '#fff',
                        flexDirection: 'row',
                        paddingVertical: 21
                    }}
                >
                    <TouchableOpacity
                        disabled={
                            dateArray.toLocaleDateString() ===
                            new Date().toLocaleDateString()
                        }
                        onPress={() => {
                            dayDecreament();
                        }}
                        style={{
                            flex: 1,
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <MaterialCommunityIcons
                            name="chevron-left"
                            color={
                                dateArray.toLocaleDateString() ===
                                new Date().toLocaleDateString()
                                    ? '#9D9D9D'
                                    : '#193C6D'
                            }
                            size={30}
                        />
                    </TouchableOpacity>
                    <View
                        style={{
                            flex: 4,
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <Text
                            style={{
                                color: '#2F2F2F',
                                fontSize: 18,
                                fontFamily: 'Poppins-Regular',
                                fontWeight: '500'
                            }}
                        >
                            {getFullDayName(dateArraySplit?.[0])}
                        </Text>
                        <View style={{ flexDirection: 'row', marginTop: 7 }}>
                            <Text
                                style={{
                                    color: '#9D9D9D',
                                    fontSize: 14,
                                    fontFamily: 'Poppins-Regular',
                                    fontWeight: '400'
                                }}
                            >
                                {getFullMonthName(dateArraySplit?.[1])}{' '}
                            </Text>
                            <Text
                                style={{
                                    color: '#9D9D9D',
                                    fontSize: 14,
                                    fontFamily: 'Poppins-Regular',
                                    fontWeight: '400'
                                }}
                            >
                                {dateArraySplit?.[2]},{' '}
                            </Text>
                            <Text
                                style={{
                                    color: '#9D9D9D',
                                    fontSize: 14,
                                    fontFamily: 'Poppins-Regular',
                                    fontWeight: '400'
                                }}
                            >
                                {dateArraySplit?.[3]}
                            </Text>
                        </View>
                    </View>
                    <TouchableOpacity
                        onPress={() => {
                            dayIncreament();
                        }}
                        style={{
                            flex: 1,
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <MaterialCommunityIcons
                            name="chevron-right"
                            color={'#193C6D'}
                            size={30}
                        />
                    </TouchableOpacity>
                </View>

                {(datalunch?.length <= 0 || datalunch === undefined) &&
                    (dataDinner?.length <= 0 || dataDinner === undefined) &&
                    !fetching && (
                        <View
                            style={{
                                flex: 1,
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}
                        >
                            <Image
                                source={require('../Images/FoodNotAvailable.png')}
                                style={styles.FoodNotAvailable}
                            />
                        </View>
                    )}
                {datalunch?.length > 0 && (
                    <View style={styles.tableView}>
                        <DataTable>
                            <DataTable.Header style={styles.headerView}>
                                <DataTable.Title textStyle={styles.headerLunch}>
                                    Lunch
                                </DataTable.Title>
                            </DataTable.Header>
                            <LinearGradient
                                start={{ x: 0, y: 1 }}
                                end={{ x: 1, y: 0 }}
                                colors={['#000', '#fff']}
                            >
                                <FlatList
                                    renderItem={({ item }) =>
                                        renderItemLunch(item)
                                    }
                                    data={datalunch}
                                    ref={(ref) => {
                                        ListviewRef = ref;
                                    }}
                                    keyExtractor={(item: any) => item.id}
                                />
                            </LinearGradient>
                        </DataTable>
                    </View>
                )}
                {dataDinner?.length > 0 && (
                    <View style={styles.tableView}>
                        <DataTable>
                            <DataTable.Header style={styles.headerDinnerView}>
                                <DataTable.Title
                                    textStyle={styles.headerDinner}
                                >
                                    Dinner
                                </DataTable.Title>
                            </DataTable.Header>
                            <LinearGradient
                                start={{ x: 0, y: 1 }}
                                end={{ x: 1, y: 0 }}
                                colors={['#000', '#fff']}
                            >
                                <FlatList
                                    renderItem={({ item }) =>
                                        renderItemDinner(item)
                                    }
                                    data={dataDinner}
                                    ref={(ref) => {
                                        ListviewRef = ref;
                                    }}
                                    keyExtractor={(item: any) => item.id}
                                />
                            </LinearGradient>
                        </DataTable>
                    </View>
                )}
            </ScrollView>

            <TouchableOpacity
                disabled={
                    ((datalunch?.length <= 0 || datalunch === undefined) &&
                        (dataDinner?.length <= 0 ||
                            dataDinner === undefined)) ||
                    dateArray.toLocaleDateString() !==
                        new Date().toLocaleDateString()
                }
                style={styles.ButtonView}
                onPress={() => GoToOrder()}
            >
                <ImageBackground
                    source={
                        ((datalunch?.length <= 0 || datalunch === undefined) &&
                            (dataDinner?.length <= 0 ||
                                dataDinner === undefined)) ||
                        dateArray.toLocaleDateString() !==
                            new Date().toLocaleDateString()
                            ? require('../Images/greyCircle.png')
                            : require('../Images/Circle.png')
                    }
                    style={styles.ImgButton}
                >
                    <Image
                        source={require('../Images/OrderPlace.png')}
                        style={styles.plusImage}
                    />
                </ImageBackground>
            </TouchableOpacity>
            <Spinner animating={fetching} />
            <ErrorHandlerPopup
                visible={errorHandlerVisibility}
                errorHandlerMessage={errorHandlerMessage}
                errorHandlerClicked={errorHandlerClicked}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    tableView: {
        margin: 20,
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#193C6C',
        borderRadius: 5,
        overflow: 'hidden'
    },
    headerView: {
        backgroundColor: '#193C6C',
        borderTopRightRadius: 4,
        borderTopLeftRadius: 4,
        borderBottomWidth: 1,
        borderBottomColor: '#193C6C'
    },
    headerLunch: {
        fontWeight: '600',
        fontSize: 16,
        fontFamily: 'Poppins-Regular',
        color: '#fff',
        marginLeft: 5
    },
    headerDinner: {
        fontWeight: '600',
        fontSize: 16,
        color: '#FFFFFF',
        marginLeft: 5,
        fontFamily: 'Poppins-Regular'
    },
    headerDinnerView: {
        backgroundColor: '#193C6C',
        borderTopRightRadius: 4,
        borderTopLeftRadius: 4,
        borderBottomWidth: 1,
        borderBottomColor: '#193C6C'
    },
    ButtonView: {
        width: 60,
        position: 'absolute',
        right: 20,
        bottom: 20
    },
    ImgButton: {
        height: 56,
        width: 56,
        resizeMode: 'cover',
        justifyContent: 'center',
        alignItems: 'center'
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
        borderColor: 'red'
    },
    rowStyle: {
        borderBottomWidth: -2,
        margin: -7,
        marginLeft: 5
    },
    itemStyles: {
        fontFamily: 'Poppins-Regular',
        fontWeight: '400',
        fontSize: 14,
        color: '#2F2F2F'
    },
    plusImage: {
        height: 20,
        width: 36,
        resizeMode: 'contain'
    },
    FoodNotAvailable: {
        height: 137,
        width: 123
    }
});

export default Food;
