import React, { useEffect, useState } from 'react';
import { SafeAreaView, View } from 'react-native';
import { httpGet } from '../../utils/http';
import { stringText } from '../../utils/constants/stringsText';
import RNActivityIndicator from '../../component/Loader';
import HolidayListCard from './HolidayListCard';
import SearchBar from '../../component/SearchBar';

// const statusTypeData = [
//     { label: 'All', value: -1 },
//     { label: "Open", value: 1 },
//     { label: "In progress", value: 2 },
//     { label: "Won't fix", value: 4 },
//     { label: "Closed", value: 5 },
//     { label: "Re-open", value: 6 }
// ];

export type HolidayListType = {
    created_at: string;
    created_by: string;
    date: string;
    deleted_at: string;
    deleted_by: string;
    desc: string;
    id: number;
    id_tenant: number;
    is_deleted: boolean;
    name: string;
    updated_at: string;
    updated_by: string;
};

const HolidayListScreen = () => {
    const [fetching, setFetching] = useState<boolean>(false);
    const [year, setYear] = useState<string>("2024");
    const [holidayData, setHolidayData] = useState<HolidayListType[]>([]);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);
    const [queryStr, setQueryStr] = useState<string>('');
    const [searchQuery, setSearchQuery] = useState<string>('');


    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    useEffect(() => {
        setFetching(true);
        httpGet(`/holidays`)
            .then((response: any) => {
                const holidayList = JSON.parse(response)?.data;
                console.log(holidayList);
                
                if (holidayList) {
                    setHolidayData(holidayList);
                }
                setFetching(false);
            })
            .catch((err) => {
                console.error('Fetch error:', err);
                setFetching(false);
                errorHandlerClicked(true, `${stringText.SomethingWentwrong}`);
            });
    }, []);
    // console.log(holidayData, 'holidayData')

    const yearCheck = (inputString: string, index: number) => {
        const dateObj = new Date(inputString);
        const DateDay = `${dateObj.getDate()}`;
        const DateMonth = `${dateObj.getMonth() + 1}`;
        const dateYear = `${dateObj.getFullYear()}`;
        // console.log("date year ", index, " : ", dateYear);
        return dateYear
    };
    const print = (data: any) => {
        // console.log(data);
        return true;
    }
    const handelOnChange = (searchStr: string) => {
        setYear(searchStr);
        setQueryStr(searchStr);
        console.log(year);
        // searchByQuery(
        //     searchStr,
        //     Number(statusCode.value),
        //     Number(priorityCode.value)
        // );
    };

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View
                style={{
                    paddingTop: 16,
                    paddingHorizontal: 16,
                    paddingBottom: 16
                }}
            >
                <SearchBar handelOnChange={handelOnChange} value={queryStr} />
            </View>
            {holidayData && holidayData.map((holiday: any, index: number) => (
                <View key={index}>
                    {
                        yearCheck(holiday?.date, index) === year
                        && print(holiday) &&
                        <>
                            <HolidayListCard
                                title={holiday?.name}
                                description={holiday?.desc}
                                date={holiday?.date}
                            />
                        </>
                    }
                </View>
            ))}
            <RNActivityIndicator animating={fetching} />
        </SafeAreaView>
    );
};

export default HolidayListScreen;