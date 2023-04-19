import React from 'react';
import {
    FlatList,
    ImageBackground,
    RefreshControl,
    SafeAreaView,
    ScrollView,
    Text,
    View
} from 'react-native';
import Spinner from '../../component/Loader';
import ErrorHandlerPopup from '../../component/ErrorHandlerPopup';
import styles from './styles';
import GreetingCard from '../../component/GreetingCard';
import { stringText } from '../../utils/constants/stringsText';

export type Props = {
    refreshing: any;
    datamonth: any;
    datamonthbirth: any;
    fetching: any;
    errorHandlerVisibility: any;
    errorHandlerMessage: any;
    errorHandlerClicked: (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => void;
    onRefresh: any
    anniversaryColorFinder: Function,
    birthdayColorFinder: any

};

const DashBoardView = (props: Props) => {
    let ListviewRef;
    const {
        refreshing,
        datamonth,
        datamonthbirth,
        fetching,
        errorHandlerVisibility,
        errorHandlerMessage,
        errorHandlerClicked,
        onRefresh,
        anniversaryColorFinder,
        birthdayColorFinder
    } = props;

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
                            source={require('../../assets/Images/topSecondBackground.png')}
                            style={styles.ImageBackTop}
                        >
                            <ImageBackground
                                resizeMode="stretch"
                                source={require('../../assets/Images/topBackground.png')}
                                style={styles.SecondImageBackTop}
                            >
                                <View>
                                    <Text style={styles.textStyle}>
                                        {stringText.DashboardTittle}
                                    </Text>
                                    <Text style={styles.textStyle}>
                                        {stringText.DashboardTittleBirthday}
                                    </Text>
                                </View>
                            </ImageBackground>
                        </ImageBackground>
                    </View>
                    {datamonth?.length > 0 && (
                        <>
                            <Text style={styles.styleText}>
                                {stringText.AnniversaryGreeting}
                            </Text>
                            <FlatList
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                renderItem={({ item, index }) =>
                                    <GreetingCard
                                    item = {item}
                                    index ={index}
                                    isBirthdayCard={false}
                                    anniversaryColorFinder={anniversaryColorFinder}
                                    />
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
                                {stringText.BirthdayGreeting}
                            </Text>
                            <FlatList
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                renderItem={({ item, index }) =>
                                    <GreetingCard
                                    item = {item}
                                    index ={index}
                                    birthdayColorFinder = {birthdayColorFinder}
                                    isBirthdayCard={true}
                                    />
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

export default DashBoardView;
