import React, { useEffect, useState } from 'react';
import { Keyboard, SafeAreaView, View } from 'react-native';
import { httpGet } from '../../utils/http';
import { stringText } from '../../utils/constants/stringsText';
import RNActivityIndicator from '../../component/Loader';
import HolidayListCard from './HolidayListCard';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { color } from '../../utils/constants/color';
import RNText from '../../component/RNText';
import styles from './styles';
import { Dropdown } from 'react-native-element-dropdown';

const statusTypeData = [
    { label: 'All', value: -1 },
    { label: "Open", value: 1 },
    { label: "In progress", value: 2 },
    { label: "Won't fix", value: 4 },
    { label: "Closed", value: 5 },
    { label: "Re-open", value: 6 }
];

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
    const [holidayData, setHolidayData] = useState<HolidayListType[]>([]);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);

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
    console.log(holidayData[0]);

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View
                style={{
                    paddingTop: 16,
                    paddingHorizontal: 16,
                    paddingBottom: 16
                }}
            >
                {/* <Dropdown
                    // containerStyle={{backgroundColor:color.WHITE}}
                    style={styles.dropDown}
                    data={statusTypeData}
                    placeholderStyle={{ color: color.BLACK }}
                    itemTextStyle={{ color: color.BLACK }}
                    selectedTextStyle={{ color: color.BLACK }}
                    maxHeight={600}
                    value={'1'}
                    labelField="label"
                    valueField="value"
                    placeholder={stringText.FilterStatus}
                    onChange={(item) => {
                        Keyboard.dismiss();
                        // handelOnChangeStatus(item.label, Number(item.value))
                    }
                    }
                /> */}
            </View>

            {holidayData && holidayData.map((holiday: any, index: number) => (
                <View key={index}>
                    <HolidayListCard
                        title={holidayData[index].name}
                        description={holidayData[index].desc}
                        date={holidayData[index].date}
                        day={holidayData[index].date}
                    />
                </View>
            ))}

            <RNActivityIndicator animating={fetching} />
        </SafeAreaView>
    );
};

export default HolidayListScreen;
