import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    Text,
    View,
    TouchableOpacity,
    ImageBackground
} from 'react-native';
import { DataTable } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Spinner from '../../component/Loader';
import { FlatList } from 'react-native-gesture-handler';
import { Image } from 'react-native';
import ErrorHandlerPopup from '../../component/ErrorHandlerPopup';
import styles from './styles';
import { color } from '../../utils/constants/color';
import { stringText } from '../../utils/constants/stringsText';
import RNText from '../../component/RNText';
import RNImage from '../../component/RNImage';

let ListviewRef;

export type Props = {
    dateArray: Date;
    dayDecreament: () => void;
    getFullDayName: any;
    dateArraySplit: any;
    getFullMonthName: any;
    dayIncreament: () => void;
    datalunch: any;
    dataDinner: any;
    fetching: boolean;
    renderItemLunch: any;
    renderItemDinner: any;
    GoToOrder: () => any;
    errorHandlerVisibility: boolean;
    errorHandlerMessage: string;
    errorHandlerClicked: (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => void;
};

const FoodView = (props: Props) => {
    const {
        dateArray,
        dayDecreament,
        getFullDayName,
        dateArraySplit,
        getFullMonthName,
        dayIncreament,
        datalunch,
        dataDinner,
        fetching,
        renderItemLunch,
        renderItemDinner,
        GoToOrder,
        errorHandlerVisibility,
        errorHandlerMessage,
        errorHandlerClicked
    } = props;

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                <View style={styles.mainViewstyles}>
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
                                    : color.DARK_BLUE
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
                        <RNText
                            style={{
                                color: color.GREY_COLOR,
                                fontSize: 18,
                                fontFamily: 'Poppins-Regular',
                                fontWeight: '500'
                            }}
                        >
                            {getFullDayName(dateArraySplit?.[0])}
                        </RNText>
                        <View style={{ flexDirection: 'row', marginTop: 7 }}>
                            <RNText
                                style={{
                                    color: '#9D9D9D',
                                    fontSize: 14,
                                    fontFamily: 'Poppins-Regular',
                                    fontWeight: '400'
                                }}
                            >
                                {getFullMonthName(dateArraySplit?.[1])}{' '}
                            </RNText>
                            <RNText
                                style={{
                                    color: '#9D9D9D',
                                    fontSize: 14,
                                    fontFamily: 'Poppins-Regular',
                                    fontWeight: '400'
                                }}
                            >
                                {dateArraySplit?.[2]},{' '}
                            </RNText>
                            <RNText
                                style={{
                                    color: '#9D9D9D',
                                    fontSize: 14,
                                    fontFamily: 'Poppins-Regular',
                                    fontWeight: '400'
                                }}
                            >
                                {dateArraySplit?.[3]}
                            </RNText>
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
                            color={color.DARK_BLUE}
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
                            <RNImage
                                source={require('../../assets/Images/FoodNotAvailable.png')}
                                style={styles.FoodNotAvailable}
                            />
                        </View>
                    )}

                {datalunch?.length > 0 && (
                    <View style={styles.tableView}>
                        <DataTable>
                            <DataTable.Header style={styles.headerView}>
                                <DataTable.Title textStyle={styles.headerLunch}>
                                    {stringText.LunchTittle}
                                </DataTable.Title>
                            </DataTable.Header>
                            <ImageBackground
                                source={require('../../assets/Images/Lunch.png')}
                                resizeMode="cover"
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
                            </ImageBackground>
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
                                    {stringText.DinnerTittle}
                                </DataTable.Title>
                            </DataTable.Header>
                            <ImageBackground
                                source={require('../../assets/Images/Dinner.jpg')}
                                resizeMode="cover"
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
                            </ImageBackground>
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
                            ? require('../../assets/Images/greyCircle.png')
                            : require('../../assets/Images/Circle.png')
                    }
                    style={styles.ImgButton}
                >
                    <RNImage
                        source={require('../../assets/Images/OrderPlace.png')}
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

export default FoodView;
