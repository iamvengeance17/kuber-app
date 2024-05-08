import React, { useEffect, useState } from "react";
import { httpGet } from "../../utils/http";
import { stringText } from "../../utils/constants/stringsText";
import { SafeAreaView, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";
import styles from "./styles";
import { color } from "../../utils/constants/color";
import NoAttendanceDetailsView from "./NoAttendanceTable";
import LateAttendanceTable from "./LateAttendanceTable";
import RNText from "../../component/RNText";
import moment from "moment";
import RNActivityIndicator from "../../component/Loader";


export type Props = {
    navigation: any;
}


const AttendanceDetailsScreen: React.FC<Props> = ({ navigation }) => {
    const [userId, setUserId] = useState<any>();
    const [selectedMonth, setSelectedMonth] = useState<string>();

    const [monthTimesheet, setMonthTimesheet] = useState<any[]>([]);
    const [monthID, setMonthId] = useState<any>();
    const [lateAttendance, setLateAttendance] = useState<any>();
    const [fetching, setFetching] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);

    const formattedTime = moment(lateAttendance?.officeTiming, 'HH:mm:ss').format('h:mm A');


    const errorHandlerClicked = (
        visibility: boolean,
        message: string
    ) => {
        setErrorHandlerVisibility(visibility);
        setErrorHandlerMessage(message);
    };

    const currentYear = new Date().getFullYear();
    const currentYearData = monthTimesheet.filter(item => {
        const year = new Date(item.start_date).getFullYear();
        return year === currentYear;
    });
    const convertDateToMonthYear = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleString('default', { month: 'long', year: 'numeric' });
    };

    
    
    useEffect(() => {
        fetchUserId();
    }, []);

    useEffect(() => {
        fetchLateAttendance();
    }, [monthID]);

    const fetchUserId = () => {
        setFetching(true);
        httpGet(`/users/user-info`)
            .then((response: any) => {
                const UserId = JSON.parse(response)?.data;
                if (UserId) {
                    setUserId(UserId?.id);
                    fetchMonth(UserId?.id);
                }
                setFetching(false);
            })
            .catch((err) => {
                setFetching(false);
                errorHandlerClicked(true, err?.response?.data?.message || stringText.SomethingWentwrong);
            });
    };

    const fetchMonth = (userId: any) => {
        setFetching(true);
        httpGet(`/attendance-timesheets?userId=${userId}`)
            .then((response: any) => {
                const timeSheet = JSON.parse(response)?.data;
                if (timeSheet) {
                    setMonthTimesheet(timeSheet);
                    setMonthId(timeSheet[0].id);
                    fetchLateAttendance();
                }
                setFetching(false);
            })
            .catch((err) => {
                setFetching(false);
                errorHandlerClicked(true, err?.response?.data?.message || stringText.SomethingWentwrong);
            });
    };

    const fetchLateAttendance = () => {
        setFetching(true);
        httpGet(`/attendance?userId=${userId}&tID=${monthID}`)
            .then((response: any) => {
                const attendance = JSON.parse(response)?.data;
                if (attendance) {
                    setLateAttendance(attendance);
                }
                setFetching(false);
            })
            .catch((err) => {
                setFetching(false);
                errorHandlerClicked(true, err?.response?.data?.message || stringText.SomethingWentwrong);
            });
    };

    return (
        <SafeAreaView style={{ flex: 1, margin: 20 }}>
            <View>
                <Dropdown
                    placeholder={selectedMonth ? selectedMonth : convertDateToMonthYear(currentYearData[0]?.start_date)}
                    style={styles.dropDown}
                    placeholderStyle={{ color: color.BLACK }}
                    itemTextStyle={{ color: color.BLACK }}
                    selectedTextStyle={{ color: color.BLACK }}
                    data={currentYearData.map(item => ({
                        label: convertDateToMonthYear(item.start_date),
                        value: item.id,
                    }))}
                    value={selectedMonth}
                    labelField="label"
                    valueField="value"
                    onChange={(item) => {
                        setSelectedMonth(item.label);
                        setMonthId(item.value)
                    }}
                />
                <RNText style={{ textAlign: "center", margin: 10, fontWeight: "bold" }}>
                    Reporting time: {formattedTime}
                </RNText>

            </View>

            <LateAttendanceTable
                lateAttendance={lateAttendance}
            />
            <NoAttendanceDetailsView
                lateAttendance={lateAttendance}
            />
            <RNActivityIndicator animating={fetching}/>
        </SafeAreaView>
    );
};

export default AttendanceDetailsScreen;
