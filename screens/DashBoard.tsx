import React, { useCallback, useEffect, useState } from 'react';
import {
    Alert,
    FlatList,
    Image,
    ImageBackground,
    RefreshControl,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';
import { httpGet } from '../utils/http';
import moment from 'moment';
import Spinner from '../component/Loader';
import CardView from 'react-native-cardview';
import ErrorHandlerPopup from '../component/ErrorHandlerPopup';

const DashBoard = () => {
    const [datamonth, setDatamonth] = useState<Array<any>>([]);
    const [datamonthbirth, setDatamonthbirth] = useState<Array<any>>([]);
    const [fetching, setFetching] = useState(false);
    const [startmonthdata, setStartonthdata] = useState(new Date());
    const [lastmonthdata, setLastmonthdata] = useState(new Date());
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] =
        useState<boolean>(false);

    const [refreshing, setRefreshing] = useState<boolean>(false);

    let ListviewRef;

    useEffect(() => {
        setFetching(true);
        getAnniversary();
    }, []);

    useEffect(() => {
        setFetching(true);
        getBirthDate();
    }, []);

    const getBirthDate = () => {
        httpGet(
            `/api/birthday_anniversary?fetch_type=birthday&from_date=${moment(
                startmonthdata
            ).format('YYYY-MM-01')}&to_date=${moment(lastmonthdata).format(
                'YYYY-MM-' + moment().daysInMonth()
            )}&orderby=name&is_active=1&happy=0`
        )
            .then((response: any) => {
                setDatamonthbirth(JSON.parse(response)?.data);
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
    };

    const getAnniversary = () => {
        httpGet(
            `/api/birthday_anniversary?fetch_type=anniversary&from_date=${moment(
                startmonthdata
            ).format('YYYY-MM-01')}&to_date=${moment(lastmonthdata).format(
                'YYYY-MM-' + moment().daysInMonth()
            )}&orderby=name&is_active=1&happy=0`
        )
            .then((response: any) => {
                setDatamonth(JSON.parse(response)?.data);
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
    };

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false);
            getAnniversary();
            getBirthDate();
        }, 2000);
    }, []);

    const anniversaryColoFinder = (index: number) => {
        var returnType = '';
        if ((index + 1) % 4 === 1) {
            returnType = '#7EB4FF';
        } else if ((index + 1) % 4 === 2) {
            returnType = '#FD7777';
        } else if ((index + 1) % 4 === 3) {
            returnType = '#FFBD53';
        } else {
            returnType = '#7DC64F';
        }
        return returnType;
    };

    const birthdayColorFinder = (index: number) => {
        var returnType = '';
        if ((index + 1) % 4 === 1) {
            returnType = '#7DC64F';
        } else if ((index + 1) % 4 === 2) {
            returnType = '#FFBD53';
        } else if ((index + 1) % 4 === 3) {
            returnType = '#FD7777';
        } else {
            returnType = '#7EB4FF';
        }
        return returnType;
    };

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    const renderBirthMonth = (item: any, index: number) => {
        return (
            <View style={styles.viewText}>
                <CardView
                    style={styles.cardView}
                    cardElevation={4}
                    cardMaxElevation={2}
                    cornerRadius={4}
                >
                    <View style={{ flexDirection: 'row' }}>
                        <Image
                            source={require('../Images/cakelogo.png')}
                            style={[
                                { marginLeft: 6, marginTop: 6 },
                                {
                                    tintColor: birthdayColorFinder(index)
                                }
                            ]}
                        />
                        <Image
                            source={{ uri: item?.profile_image }}
                            style={styles.ImgPro}
                        />
                        <View
                            style={[
                                styles.cardTopRightViewBirthday,
                                { backgroundColor: birthdayColorFinder(index) }
                            ]}
                        >
                            <Text style={styles.cardTopRightText}>
                                {item?.date?.split(' ')?.[0]?.match(/\d/g)}
                            </Text>
                            <Text style={styles.cardTopRightText}>
                                {item?.date?.split(' ')?.[1]}
                            </Text>
                        </View>
                    </View>
                    <View
                        style={{
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}
                    >
                        <Text numberOfLines={1} style={styles.cakeText}>
                            {item?.first_name} {item?.last_name}
                        </Text>
                        <Text numberOfLines={1} style={styles.cakeNameText}>
                            {item?.message}!
                        </Text>
                    </View>
                </CardView>
            </View>
        );
    };

    const renderAnniMonth = (item: any, index: number) => {
        return (
            <View style={styles.viewText}>
                <CardView
                    style={styles.cardView}
                    cardElevation={4}
                    cardMaxElevation={2}
                    cornerRadius={4}
                >
                    <View style={{ flexDirection: 'row' }}>
                        <Image
                            source={require('../Images/work.png')}
                            style={[
                                { marginLeft: 6, marginTop: 6 },
                                { tintColor: anniversaryColoFinder(index) }
                            ]}
                        />
                        <Image
                            source={{ uri: item?.profile_image }}
                            style={styles.ImgPro}
                        />
                        <View
                            style={[
                                styles.cardTopRightView,
                                {
                                    backgroundColor:
                                        anniversaryColoFinder(index)
                                }
                            ]}
                        >
                            <Text style={styles.cardTopRightText}>
                                {item?.date?.split(' ')?.[0]?.match(/\d/g)}
                            </Text>
                            <Text style={styles.cardTopRightText}>
                                {item?.date?.split(' ')?.[1]}
                            </Text>
                        </View>
                    </View>
                    <View
                        style={{
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}
                    >
                        <Text numberOfLines={1} style={styles.cakeText}>
                            {item?.first_name} {item?.last_name}
                        </Text>
                        <Text numberOfLines={1} style={styles.cakeNameText}>
                            {item?.message}!
                        </Text>
                    </View>
                </CardView>
            </View>
        );
    };

    return (
        <>
            <SafeAreaView>
                <ScrollView
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                        />
                    }
                >
                    <View style={{ paddingHorizontal: 16, marginBottom: 41 }}>
                        <ImageBackground
                            resizeMode="stretch"
                            source={require('../Images/topSecondBackground.png')}
                            style={styles.ImageBackTop}
                        >
                            <ImageBackground
                                resizeMode="stretch"
                                source={require('../Images/topBackground.png')}
                                style={styles.SecondImageBackTop}
                            >
                                <View>
                                    <Text style={styles.textStyle}>
                                        Tudipversaries &
                                    </Text>
                                    <Text style={styles.textStyle}>
                                        Birthday’s
                                    </Text>
                                </View>
                            </ImageBackground>
                        </ImageBackground>
                    </View>
                    {datamonth?.length > 0 && (
                        <>
                            <Text style={styles.styleText}>
                                Happy Tudipversary!
                            </Text>
                            <FlatList
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                renderItem={({ item, index }) =>
                                    renderAnniMonth(item, index)
                                }
                                data={datamonth}
                                ref={(ref) => {
                                    ListviewRef = ref;
                                }}
                                keyExtractor={(item: any) => item?.id}
                            />
                        </>
                    )}
                    {datamonthbirth?.length > 0 && (
                        <>
                            <Text style={styles.styleText}>
                                Happy Birthday Tudipians!
                            </Text>
                            <FlatList
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                renderItem={({ item, index }) =>
                                    renderBirthMonth(item, index)
                                }
                                data={datamonthbirth}
                                ref={(ref) => {
                                    ListviewRef = ref;
                                }}
                                keyExtractor={(item: any) => item?.id}
                            />
                        </>
                    )}
                </ScrollView>
            </SafeAreaView>
            <Spinner animating={fetching} />
            <ErrorHandlerPopup
                visible={errorHandlerVisibility}
                errorHandlerMessage={errorHandlerMessage}
                errorHandlerClicked={errorHandlerClicked}
            />
        </>
    );
};

const styles = StyleSheet.create({
    mainView: {
        flex: 1,
        backgroundColor: '#F8F8F8'
    },
    ImageBackTop: {
        height: 120,
        width: '100%',
        borderRadius: 8,
        marginTop: 12,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center'
    },
    SecondImageBackTop: {
        height: 120,
        width: '100%',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center'
    },
    textStyle: {
        fontWeight: '700',
        fontSize: 19,
        color: '#2F2F2F',
        textAlign: 'center',
        fontFamily: 'Poppins-Regular'
    },
    textStyle1: {
        fontWeight: '400',
        fontSize: 25,
        color: '#2F2F2F',
        textAlign: 'center'
    },
    cardView: {
        alignSelf: 'center',
        backgroundColor: '#fff',
        justifyContent: 'center',
        paddingBottom: 11
    },
    cakeText: {
        fontSize: 12,
        color: '#2F2F2F',
        fontWeight: '600',
        fontFamily: 'Poppins-Regular',
        marginTop: 2,
        textAlign: 'center',
        width: 100
    },
    cakeNameText: {
        textAlign: 'center',
        fontSize: 10,
        color: '#2F2F2F',
        fontWeight: '400',
        fontFamily: 'Poppins-Regular',
        marginTop: 2,
        width: 100
    },
    cakeImage: {
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 15
    },
    cardTopRightView: {
        width: 36,
        height: 36,
        backgroundColor: '#7EB4FF',
        borderTopRightRadius: 8,
        borderBottomRightRadius: 8,
        justifyContent: 'center',
        alignItems: 'center'
    },
    cardTopRightText: {
        fontWeight: '600',
        fontSize: 10,
        fontFamily: 'Poppins-Regular',
        color: '#fff'
    },
    cakeImgBack: {
        backgroundColor: '#FFDFAC',
        height: 150,
        width: 50
    },
    cakeImgBack1: {
        backgroundColor: '#BFDAFF',
        height: 150,
        width: 50
    },
    viewText: {
        marginLeft: 12,
        marginBottom: 41
    },
    styleText: {
        left: 10,
        fontSize: 18,
        color: '#193C6C',
        fontWeight: '500',
        marginBottom: 18,
        fontFamily: 'Poppins-Regular'
    },
    ImgPro: {
        height: 48,
        width: 48,
        borderWidth: 1,
        borderRadius: 100,
        alignSelf: 'center',
        borderColor: '#AF2C1B',
        marginLeft: 25,
        marginRight: 15,
        marginTop: 16
    },
    cardTopRightViewBirthday: {
        width: 36,
        height: 36,
        backgroundColor: '#FFBD53',
        borderTopRightRadius: 8,
        borderBottomRightRadius: 8,
        justifyContent: 'center',
        alignItems: 'center'
    }
});

export default DashBoard;
