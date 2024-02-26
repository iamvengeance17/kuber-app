import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { httpGet } from '../../utils/http';
import AttendanceHistoryView from './AttendanceHistoryView';
import { TouchableOpacity, View } from 'react-native';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import { color } from '../../utils/constants/color';
import styles from './styles';
import { stringText } from '../../utils/constants/stringsText';
import { AttendanceHistoryResponse } from '../../interfaces';
import { navigationStringText } from '../../utils/constants/navigationStringText';
import { useDispatch, useSelector } from "react-redux";
import { fetchUserAttendanceHistory, userAttendanceHistory } from '../../services/slice/attendanceHistorySlice';


export type Props = {
    navigation: any
}

const AttendanceHistoryScreen = (props: Props) => {

    const dispatch = useDispatch();
    const { isLoading, error, attendanceHistoryData } = useSelector(userAttendanceHistory);

    const { navigation } = props;
    const [datesearch, setDateSearch] = useState(new Date());
    const [datelast, setDateLast] = useState(new Date());
    const [opensearch, setOpenSearch] = useState<boolean>(false);
    const [openlast, setOpenlast] = useState<boolean>(false);
    const [fetching, setFetching] = useState<boolean>(false);
    const [tableData, setTableData] = useState<Array<AttendanceHistoryResponse> | any>();
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);

    useEffect(() => {
        LoadHistory();
    }, []);

    useEffect(() => {
        LoadHistory();
    }, [datesearch, datelast]);

    useEffect(() => {
        if (attendanceHistoryData) {
            const tableColumn: Array<any> = [];
            if (attendanceHistoryData?.length > 0) {
                attendanceHistoryData?.map(
                    (item: any, index: number) => {
                        const date = item?.date
                        const inTime = item?.in_time
                        const outTime = item?.out_time
                        const totalHrs = item?.total_hours
                        const innerItem = [date, inTime, outTime, totalHrs, getLogs(item?.id)];
                        tableColumn?.push(innerItem);
                    }
                );
            }
            const tableData: any = {
                tableHead: [`${stringText.DateText}`, `${stringText.InTime}`, `${stringText.OutTime}`,
                `${stringText.TotalHrs}`, `${stringText.ViewLogs}`],
                tableData: tableColumn
            };
            setTableData(tableData);
            setFetching(isLoading);
        }
    }, [attendanceHistoryData, isLoading])

    useEffect(() => {
        if(error){
            errorHandlerClicked(true,error?.message)
        }
    }, [error])

    const LoadHistory = () => {

        if (datesearch?.valueOf() > datelast?.valueOf()) {
            errorHandlerClicked(
                true,
                `${stringText.SelectCorrectDate}`
            );
        } else {
            setFetching(true);
            dispatch(fetchUserAttendanceHistory(`/api/attendance_history?order_type=2&from_date=${moment(datesearch).format('YYYY-MM-DD')}&to_date=${moment(datelast).format('YYYY-MM-DD')}`) as any)
            //     httpGet(
            //         `/api/attendance_history?order_type=2&from_date=${moment(
            //             datesearch
            //         ).format('YYYY-MM-DD')}&to_date=${moment(datelast).format(
            //             'YYYY-MM-DD'
            //         )}`
            //     )
            //         .then((response: any) => {
            //             const tableColumn: Array<any> = [];
            //             if (JSON.parse(response)?.data?.length > 0){
            //                 console.log(response?.data);

            //                 JSON.parse(response)?.data?.map(
            //                     (item: any, index: number) => {
            //                         const date = item?.date
            //                         const inTime = item?.in_time
            //                         const outTime = item?.out_time
            //                         const totalHrs = item?.total_hours
            //                         const innerItem = [date, inTime, outTime, totalHrs, getLogs(item?.id)];
            //                         tableColumn?.push(innerItem);
            //                     }
            //                 );
            //             }
            //             const tableData: any = {
            //                 tableHead: [`${stringText.DateText}`, `${stringText.InTime}`, `${stringText.OutTime}`,
            //                 `${stringText.TotalHrs}`, `${stringText.ViewLogs}`],
            //                 tableData: tableColumn
            //             };
            //             setTableData(tableData);
            //             setFetching(false);
            //         })
            //         .catch((err) => {
            //             setFetching(false);
            //             if (
            //                 err?.response?.data?.message !== undefined &&
            //                 err?.response?.data?.message !== null &&
            //                 err?.response?.data?.message !== ''
            //             ) {
            //                 errorHandlerClicked(true, err?.response?.data?.message);
            //             } else {
            //                 errorHandlerClicked(
            //                     true,
            //                     `${stringText.SomethingWentwrong}`
            //                 );
            //             }
            //         });
        }
    };

    const getLogs = (userId: any) => {
        return (
            <View style={styles.viewLogsView}>
                <TouchableOpacity onPress={() => navigation.navigate(navigationStringText.AttendanceLogs, { "userId": userId })}>
                    <EvilIcons
                        name="exclamation"
                        color={color.DARK_BLUE}
                        size={24}
                    />
                </TouchableOpacity>
            </View>
        )
    };

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    return (
        <AttendanceHistoryView
            navigation={navigation}
            datesearch={datesearch}
            setOpenSearch={setOpenSearch}
            datelast={datelast}
            setOpenlast={setOpenlast}
            opensearch={opensearch}
            setDateSearch={setDateSearch}
            openlast={openlast}
            setDateLast={setDateLast}
            tableData={tableData}
            fetching={fetching}
            errorHandlerVisibility={errorHandlerVisibility}
            errorHandlerMessage={errorHandlerMessage}
            errorHandlerClicked={errorHandlerClicked}
        />
    );
};

export default AttendanceHistoryScreen;
