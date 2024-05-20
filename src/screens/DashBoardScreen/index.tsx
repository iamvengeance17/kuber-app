import React, { useCallback, useEffect, useState } from 'react';
import { httpGet } from '../../utils/http';
import moment from 'moment';
import DashBoardView from './DashboardView';
import { color } from '../../utils/constants/color';
import { stringText } from '../../utils/constants/stringsText';
import ForceUpdatePopup from '../../component/ForceUpdatePopup';
import { SafeAreaView } from 'react-native';

const DashBoardScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [datamonth, setDatamonth] = useState<Array<any>>([]);
    const [dataHoliday, setDataHoliday] = useState<Array<any>>([]);
    const [datamonthbirth, setDatamonthbirth] = useState<Array<any>>([]);
    const [fetching, setFetching] = useState<boolean>(false);
    const [startmonthdata, setStartonthdata] = useState(new Date());
    const [lastmonthdata, setLastmonthdata] = useState(new Date());
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] =
        useState<boolean>(false);
    const [refreshing, setRefreshing] = useState<boolean>(false);
    const [expandedCards, setExpandedCards] = useState(
        Array(datamonthbirth.length).fill(false)
    );

    useEffect(() => {
        getAnniversary();
        getBirthDate();
        getHolidays();
    }, []);

    const getBirthDate = () => {
        setFetching(true);
        httpGet(
            `/users/birthday_anniversary?fetch_type=birthday&from_date=${moment(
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
                errorHandlerClicked(
                    true,
                    err?.response?.data?.message ||
                    stringText.SomethingWentwrong
                );
            });
    };

    const getAnniversary = () => {
        setFetching(true);
        httpGet(
            `/users/birthday_anniversary?fetch_type=anniversary&from_date=${moment(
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
                errorHandlerClicked(
                    true,
                    err?.response?.data?.message ||
                    stringText.SomethingWentwrong
                );
            });
    };

    const getHolidays = () => {
        setFetching(true);
        httpGet(`/holidays`)
            .then((response: any) => {
                const holidayList = JSON.parse(response)?.data;
                if (holidayList) {
                    holidayList.sort(
                        (a: any, b: any) =>
                            new Date(a.date).getTime() -
                            new Date(b.date).getTime()
                    );

                    const currentDate = new Date();
                    const upcommingholiday = holidayList.filter((holiday: any) => new Date(holiday.date) > currentDate);
                    setDataHoliday(upcommingholiday[0]);
                    console.log(upcommingholiday[0]);
                    
                }
                setFetching(false);
            })
            .catch((err) => {
                console.error('Fetch error:', err);
                setFetching(false);
                errorHandlerClicked(true, `${stringText.SomethingWentwrong}`);
            });
    }

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false);
            getAnniversary();
            getBirthDate();
        }, 2000);
    }, []);

    const anniversaryColorFinder = (index: number) => {
        let returnType = '';
        if ((index + 1) % 4 === 1) {
            returnType = color.LIGHT_BLUE;
        } else if ((index + 1) % 4 === 2) {
            returnType = color.LIGHT_RED;
        } else if ((index + 1) % 4 === 3) {
            returnType = color.LIGHT_YELLO;
        } else {
            returnType = color.LIGHT_GREEN;
        }
        return returnType;
    };

    const birthdayColorFinder = (index: number) => {
        let returnType = '';
        if ((index + 1) % 4 === 1) {
            returnType = color.LIGHT_GREEN;
        } else if ((index + 1) % 4 === 2) {
            returnType = color.LIGHT_YELLO;
        } else if ((index + 1) % 4 === 3) {
            returnType = color.LIGHT_RED;
        } else {
            returnType = color.LIGHT_BLUE;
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

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <DashBoardView
                refreshing={refreshing}
                datamonth={datamonth}
                datamonthbirth={datamonthbirth}
                fetching={fetching}
                errorHandlerVisibility={errorHandlerVisibility}
                errorHandlerMessage={errorHandlerMessage}
                errorHandlerClicked={errorHandlerClicked}
                onRefresh={onRefresh}
                anniversaryColorFinder={anniversaryColorFinder}
                birthdayColorFinder={birthdayColorFinder}
                navigation={navigation}
                dataHoliday={dataHoliday}
            />
        </SafeAreaView>
    );
};

export default DashBoardScreen;
