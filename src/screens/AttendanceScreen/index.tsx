import React, { useEffect, useState } from 'react';
import AttendanceView from './AttendanceView';
import { httpPost } from '../../utils/http';
import GetLocation from 'react-native-get-location';
import moment from 'moment';

const AttendanceScreen = () => {
    const [selectedButton, setSelectedButton] = useState(0);
    const [attendanceInButtonClicked, setAttendanceInButtonClicked] = useState();
    const [attendanceOutButtonClicked, setAttendanceOutButtonClicked] = useState();
    const [datetoday, setDatetoday] = useState<Date>(new Date());
    const [loader, setLoader] = useState(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    useEffect(() =>{
        setLoader(true);
        InAttedanceGenerate();
    }, []);

    useEffect(() =>{
        setLoader(true);
        OutAttedanceGenerate();
    }, []);

    const InAttedanceGenerate = () => {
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
                httpPost('/api/generate_attendance_qr', payload)
                    .then(async (response: any) => {
                        setAttendanceInButtonClicked(
                            JSON.parse(response)?.data?.file_name
                        );
                        setLoader(false);
                    })
                    .catch((err) => {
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
                                'Something went wrong. Please try again later.'
                            );
                        }
                    });
                return location;
            })
            .catch((error) => {
                errorHandlerClicked(
                    true,
                    'Please confirm your have enabled your device location.'
                );
            });
    };

    const OutAttedanceGenerate = () => {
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
                httpPost('/api/generate_attendance_qr', payload)
                    .then(async (response: any) => {
                        setAttendanceOutButtonClicked(
                            JSON.parse(response)?.data?.file_name
                        );
                        setLoader(false);
                    })
                    .catch((err) => {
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
                                'Something went wrong. Please try again later.'
                            );
                        }
                    });
                return location;
            })
            .catch((error) => {
                errorHandlerClicked(
                    true,
                    'Please confirm your have enabled your device location.'
                );
            });
    };

    return (
        <AttendanceView
            setSelectedButton={setSelectedButton}
            selectedButton={selectedButton}
            InAttedanceGenerate={InAttedanceGenerate}
            attendanceInButtonClicked={attendanceInButtonClicked}
            OutAttedanceGenerate ={OutAttedanceGenerate}
            errorHandlerVisibility={errorHandlerVisibility}
            errorHandlerMessage={errorHandlerMessage}
            errorHandlerClicked={errorHandlerClicked}
            attendanceOutButtonClicked = {attendanceOutButtonClicked}
            loader={loader}
        />
    );
};

export default AttendanceScreen;
