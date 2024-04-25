import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import moment from 'moment';
import { httpGet, httpPost } from '../../utils/http';
import HistoryView from './HistoryView';
import styles from './styles';
import { stringText } from '../../utils/constants/stringsText';
import { color } from '../../utils/constants/color';
import { OrderStatus } from '../../utils/enumConstants';
import { useDispatch, useSelector } from "react-redux";
import { fetchUserFoodHistory, userFoodHistory } from '../../services/slice/foodHistorySlice';
import RNImage from '../../component/RNImage';

const History = () => {

    const dispatch = useDispatch();
    const { isLoading, error, foodHistoryData } = useSelector(userFoodHistory)

    const [datesearch, setDateSearch] = useState(new Date());
    const [datelast, setDateLast] = useState(new Date());
    const [opensearch, setOpenSearch] = useState<boolean>(false);
    const [openlast, setOpenlast] = useState<boolean>(false);
    const [fetching, setFetching] = useState<boolean>(false);
    const [tableData, setTableData] = useState<any>();
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);
    const [todaydate, setTodaydate] = useState(new Date());

    useEffect(() => {
        LoadHistory();
    }, []);

    useEffect(() => {
        LoadHistory();
    }, [datesearch, datelast]);

    useEffect(() => {
        const tableColumn: Array<any> = [];
        if (foodHistoryData?.length > 0) {
            foodHistoryData?.map(
                (item: any, index: number) => {
                    // const tempDate = item?.order_date
                    //     ?.split(' ')?.[0]
                    //     ?.split('-');
                    // const date = `${tempDate?.[2]}/${tempDate?.[1]}/${tempDate?.[0]}`;
                    const date = item.date;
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
                    tableColumn?.push(innerItem);
                }
            );
        }
        const tableData = {
            tableHead: [`${stringText.DateText}`, `${stringText.OrderIDText}`, `${stringText.Status}`],
            tableData: tableColumn
        };
        setTableData(tableData);
        setFetching(isLoading);
    }, [foodHistoryData,error ,isLoading])

    useEffect(() => {
        if (error) {
            errorHandlerClicked(true, error?.message)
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
            dispatch(fetchUserFoodHistory(`/food_order_history?order_type=2&from_date=${moment(datesearch).format('YYYY-MM-DD')}&to_date=${moment(datelast).format('YYYY-MM-DD')}`) as any)
            // httpGet(
            //     `/food_order_history?order_type=2&from_date=${moment(
            //         datesearch
            //     ).format('YYYY-MM-DD')}&to_date=${moment(datelast).format(
            //         'YYYY-MM-DD'
            //     )}`
            // )
            // .then((response: any) => {
            //     const tableColumn: Array<any> = [];
            //     if (JSON.parse(response)?.data?.length > 0) {
            //         JSON.parse(response)?.data?.map(
            //             (item: any, index: number) => {
            //                 const tempDate = item?.order_date
            //                     ?.split(' ')?.[0]
            //                     ?.split('-');
            //                 const date = `${tempDate?.[2]}/${tempDate?.[1]}/${tempDate?.[0]}`;
            //                 const innerItem = [
            //                     date,
            //                     getOrderIdViewCell(
            //                         todaydate,
            //                         date,
            //                         item?.id,
            //                         item?.status
            //                     ),
            //                     getOrderStatusViewCell(item?.status)
            //                 ];
            //                 tableColumn?.push(innerItem);
            //             }
            //         );
            //     }

            //     const tableData = {
            //         tableHead: [`${stringText.DateText}`, `${stringText.OrderIDText}`, `${stringText.Status}`],
            //         tableData: tableColumn
            //     };
            //     setTableData(tableData);
            //     setFetching(false);
            // })
            // .catch((err) => {
            //     setFetching(false);
            //     if (
            //         err?.response?.data?.message !== undefined &&
            //         err?.response?.data?.message !== null &&
            //         err?.response?.data?.message !== ''
            //     ) {
            //         errorHandlerClicked(true, err?.response?.data?.message);
            //     } else {
            //         errorHandlerClicked(
            //             true,
            //             `${stringText.SomethingWentwrong}`
            //         );
            //     }
            // });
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
                {todayDate === date && status !== OrderStatus.CANCELLED && (
                    <TouchableOpacity
                        onPress={() => cancelOrderButtonFunction(id)}
                        style={{ position: 'absolute', right: 10 }}
                    >
                        <RNImage
                            source={require('../../assets/Images/CancelIcon.png')}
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
                        status === OrderStatus.CANCELLED
                            ? { color: color.PRIMARY_ACTIVE }
                            : { color: color.DARK_GREEN }
                    ]}
                >
                    {status}
                </Text>
            </View>
        );
    };

    const cancelOrderButtonFunction = (id: number) => {
        setFetching(true);
        const payload = {
            food_order_id: id
        };
        httpPost('/cancel_food_order/', payload)
            .then(async (res: any) => {
                setFetching(false);
                const response = JSON.parse(res);
                LoadHistory();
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
                        `${stringText.SomethingWentwrong}`
                    );
                }
            });
    };

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    return (
        <HistoryView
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

export default History;
