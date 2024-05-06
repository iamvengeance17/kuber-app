import React, { useEffect, useState } from 'react';
import AttendanceView from './AttendanceView';
import { httpPost } from '../../utils/http';
import GetLocation from 'react-native-get-location';
import moment from 'moment';
import { stringText } from '../../utils/constants/stringsText';
import { useFocusEffect } from '@react-navigation/native';

const AttendanceScreen = () => {
    const [selectedButton, setSelectedButton] = useState<number>(0);
    const [attendanceInButtonClicked, setAttendanceInButtonClicked] = useState<string>('');
    const [attendanceOutButtonClicked, setAttendanceOutButtonClicked] = useState<string>('');
    const [datetoday, setDatetoday] = useState<Date>(new Date());
    const [loader, setLoader] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);
    const [qrStatus, setQRStatus] = useState<string>('IN');

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    useEffect(() => {
        setQRStatus('IN');
        InAttedanceGenerate();
    }, []);

    // useEffect(() => {
    //     const interval = setInterval(() => {
    //       if(qrStatus=='IN'){
    //         InAttedanceGenerate()
    //       }else{
    //         OutAttedanceGenerate()
    //       }
    //     }, 15000); 
    //     return () => clearInterval(interval);
    //   }, []);

    useFocusEffect(
        React.useCallback(() => {
            const interval = setInterval(() => {
                if (qrStatus == 'IN') {
                    InAttedanceGenerate()
                } else {
                    OutAttedanceGenerate()
                }
            }, 15000);
            return () => clearInterval(interval);
        }, [])
    );

    const InAttedanceGenerate = () => {
        console.log("InAttedanceGenerate");

        setLoader(true);
        GetLocation.getCurrentPosition({
            enableHighAccuracy: true,
            timeout: 60000
        })
            .then((location) => {
                const payload = {
                    order_type: '1',
                    order_date: `${moment(datetoday).format('YYYY-MM-DD')}`,
                    latitude: `${location?.latitude}`,
                    longitude: `${location?.longitude}`
                };
                httpPost('/generate_attendance_qr', payload)
                    .then(async (response: any) => {
                        console.log("in button clicked ");

                        setAttendanceInButtonClicked(
                            JSON.parse(response)?.data?.file_name
                        );
                        setLoader(false);
                    })
                    .catch((err) => {
                        setLoader(false);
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
                return location;
            })
            .catch((error) => {
                setLoader(false);
                errorHandlerClicked(
                    true,
                    `${stringText.ConfirmLocation}`
                );
            });
    };

    const OutAttedanceGenerate = () => {
        console.log("OutAttedanceGenwerate");

        setLoader(true);
        GetLocation.getCurrentPosition({
            enableHighAccuracy: true,
            timeout: 60000
        })
            .then((location) => {
                const payload = {
                    order_type: '2',
                    order_date: `${moment(datetoday).format('YYYY-MM-DD')}`,
                    latitude: `${location?.latitude}`,
                    longitude: `${location?.longitude}`
                };
                httpPost('/generate_attendance_qr', payload)
                    .then(async (response: any) => {
                        console.log("out button clicked");

                        setAttendanceOutButtonClicked(
                            JSON.parse(response)?.data?.file_name
                        );
                        setLoader(false);
                    })
                    .catch((err) => {
                        setLoader(false);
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
                return location;
            })
            .catch(() => {
                setLoader(false);
                errorHandlerClicked(
                    true,
                    `${stringText.ConfirmLocation}`
                );
            });
    };

    return (
        <AttendanceView
            setQRStatus={setQRStatus}
            setSelectedButton={setSelectedButton}
            selectedButton={selectedButton}
            InAttedanceGenerate={InAttedanceGenerate}
            attendanceInButtonClicked={attendanceInButtonClicked}
            OutAttedanceGenerate={OutAttedanceGenerate}
            errorHandlerVisibility={errorHandlerVisibility}
            errorHandlerMessage={errorHandlerMessage}
            errorHandlerClicked={errorHandlerClicked}
            attendanceOutButtonClicked={attendanceOutButtonClicked}
            loader={loader}
        />
    );
};

export default AttendanceScreen;
