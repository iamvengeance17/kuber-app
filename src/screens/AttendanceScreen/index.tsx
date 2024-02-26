import React, { useEffect, useState } from 'react';
import AttendanceView from './AttendanceView';
import { httpPost } from '../../utils/http';
import GetLocation from 'react-native-get-location';
import moment from 'moment';
import { stringText } from '../../utils/constants/stringsText';
import { useDispatch, useSelector } from "react-redux";
import { postAttendanceData, userAttendanceData } from '../../services/slice/attendanceSlice';
import { postAttendanceOutData, userAttendanceOutData } from '../../services/slice/attendanceOutSlice';
import apiConstant from '../../utils/constants/apiConstant';



const AttendanceScreen = () => {

    const dispatch = useDispatch();
    const { isLoading, error, attendanceData } = useSelector(userAttendanceData)
    const { isOutLoading, outError, attendanceOutData } = useSelector(userAttendanceOutData)

    const [selectedButton, setSelectedButton] = useState<number>(0);
    const [attendanceInButtonClicked, setAttendanceInButtonClicked] = useState<string>('');
    const [attendanceOutButtonClicked, setAttendanceOutButtonClicked] = useState<string>('');
    const [datetoday, setDatetoday] = useState<Date>(new Date());
    const [loader, setLoader] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);


    useEffect(() => {
        if (error) {
            errorHandlerClicked(true, error?.message)
        }
    }, [error])
    useEffect(() => {
        if (error) {
            errorHandlerClicked(true, error?.message)
        }
    }, [outError])

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    useEffect(() => {
        InAttedanceGenerate();
    }, []);

    useEffect(() => {
        if (attendanceData) {
            setAttendanceInButtonClicked(
                attendanceData.file_name
            );
        }
        setLoader(isLoading)
    }, [attendanceData, isLoading])

    useEffect(() => {
        if (attendanceOutData) {
            setAttendanceOutButtonClicked(
                attendanceOutData.file_name
            );
        }
        setLoader(isOutLoading)
    }, [attendanceOutData, isOutLoading])

    const InAttedanceGenerate = () => {
        // setLoader(true);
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

                dispatch(postAttendanceData(payload) as any)
                //     httpPost('/api/generate_attendance_qr', payload)
                //         .then(async (response: any) => {
                //             setAttendanceInButtonClicked(
                //                 JSON.parse(response)?.data?.file_name
                //             );
                //             console.log("response harshada attendance",JSON.parse(response)?.data);

                //             setLoader(false);
                //         })
                //         .catch((err) => {
                //             setLoader(false);
                //             if (
                //                 err?.response?.data?.message !== undefined &&
                //                 err?.response?.data?.message !== null &&
                //                 err?.response?.data?.message !== ''
                //             ) {
                //                 errorHandlerClicked(
                //                     true,
                //                     err?.response?.data?.message
                //                 );
                //             } else {
                //                 errorHandlerClicked(
                //                     true,
                //                     `${stringText.SomethingWentwrong}`
                //                 );
                //             }
                //         });
                //     return location;
                // })
                // .catch((error) => {
                //     setLoader(false);
                //     errorHandlerClicked(
                //         true,
                //         `${stringText.ConfirmLocation}`
                //     );
            });
    };

    const OutAttedanceGenerate = () => {
        // setLoader(true);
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
                dispatch(postAttendanceOutData(payload) as any)
                //     httpPost('/api/generate_attendance_qr', payload)
                //         .then(async (response: any) => {
                //             setAttendanceOutButtonClicked(
                //                 JSON.parse(response)?.data?.file_name
                //             );
                //             setLoader(false);
                //         })
                //         .catch((err) => {
                //             setLoader(false);
                //             if (
                //                 err?.response?.data?.message !== undefined &&
                //                 err?.response?.data?.message !== null &&
                //                 err?.response?.data?.message !== ''
                //             ) {
                //                 errorHandlerClicked(
                //                     true,
                //                     err?.response?.data?.message
                //                 );
                //             } else {
                //                 errorHandlerClicked(
                //                     true,
                //                     `${stringText.SomethingWentwrong}`
                //                 );
                //             }
                //         });
                //     return location;
                // })
                // .catch(() => {
                // setLoader(false);
                // errorHandlerClicked(
                //     true,
                //     `${stringText.ConfirmLocation}`
                // );
            });
    };

    return (
        <AttendanceView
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
