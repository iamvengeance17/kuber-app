import React, { useEffect, useState } from 'react';
import AttendanceView from './AttendanceView';
import { httpPost } from '../../utils/http';
import GetLocation from 'react-native-get-location';
import moment from 'moment';
import { stringText } from '../../utils/constants/stringsText';
import { useFocusEffect } from '@react-navigation/native';
import { enableSecureView, forbidAndroidShare } from 'react-native-prevent-screenshot-ios-android';
import { Platform } from 'react-native';

const AttendanceScreen = () => {
    const [selectedButton, setSelectedButton] = useState<number>(0);
    const [attendanceInButtonClicked, setAttendanceInButtonClicked] = useState<string>('');
    const [attendanceOutButtonClicked, setAttendanceOutButtonClicked] = useState<string>('');
    const [datetoday, setDatetoday] = useState<Date>(new Date());
    const [loader, setLoader] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);
    const [qrStatus, setQRStatus] = useState<string>('IN');
    const [qrCodeTimer, setQrCodeTimer] = useState<number>(30);
    const [qrCodeAPITimer, setQrCodeAPITimer] = useState<number>(30);
    const [QRCodeError, setQRCodeError] = useState<boolean>(false);

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    useEffect(()=>{
        if (Platform.OS === 'android') {
            forbidAndroidShare(); //This function blocks the Screen share/Recording and taking screenshot for android devices.
            // allowAndroidShare(); //This function allows to provide back the Screen share/Recording and screenshot functionality for android devices
          }
          if (Platform.OS == 'ios') {
            enableSecureView(); //This function blocks the Screen share/Recording and taking screenshot for iOS devices.
            // disableSecureView(); //This function allows to provide back the Screen share/Recording and screenshot functionality for iOS devices
          }
    },[])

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
    //     }, 20000); 
    //     return () => clearInterval(interval);
    //   }, []);

    useFocusEffect(
        React.useCallback(() => {
            const interval = setInterval(() => {
                if (qrCodeTimer > 0) {
                    setQrCodeTimer(qrCodeTimer => qrCodeTimer - 1);
                }
                else {
                    clearInterval(interval);
                    return 0;
                }
            }, 1000);
            return () => clearInterval(interval);
        }, [])
    );
    useFocusEffect(
        React.useCallback(() => {
            const interval = setInterval(() => {
                if (qrStatus == 'IN') {
                    InAttedanceGenerate()
                } else {
                    OutAttedanceGenerate()
                }
            }, qrCodeAPITimer * 1000);
            return () => clearInterval(interval);
        }, [qrCodeAPITimer])
    );

    const InAttedanceGenerate = () => {
        // console.log("InAttedanceGenerate");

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
                        // console.log("in button clicked ");
                        // console.log(response);
                        setQRCodeError(false);
                        setAttendanceInButtonClicked(
                            JSON.parse(response)?.data?.file_name
                        );
                        setQrCodeAPITimer(JSON.parse(response)?.data.expired_in)
                        setQrCodeTimer(JSON.parse(response)?.data.expired_in)
                        setLoader(false);
                    })
                    .catch((err) => {
                        setLoader(false);
                        if (
                            err?.response?.data?.message !== undefined &&
                            err?.response?.data?.message !== null &&
                            err?.response?.data?.message !== ''
                        ) {
                            setQRCodeError(true);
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
                setQRCodeError(true);
                errorHandlerClicked(
                    true,
                    `${stringText.ConfirmLocation}`
                );
            });
    };

    const OutAttedanceGenerate = () => {
        // console.log("OutAttedanceGenwerate");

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
                        // console.log("out button clicked");
                        setQRCodeError(false);
                        setAttendanceOutButtonClicked(
                            JSON.parse(response)?.data?.file_name
                        );
                        setQrCodeAPITimer(JSON.parse(response)?.data.expired_in)
                        setQrCodeTimer(JSON.parse(response)?.data.expired_in)
                        setLoader(false);
                    })
                    .catch((err) => {
                        setLoader(false);
                        if (
                            err?.response?.data?.message !== undefined &&
                            err?.response?.data?.message !== null &&
                            err?.response?.data?.message !== ''
                        ) {
                            setQRCodeError(true);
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
                setQRCodeError(true);
                errorHandlerClicked(
                    true,
                    `${stringText.ConfirmLocation}`
                );
            });
    };

    return (
        <AttendanceView
            QRCodeError={QRCodeError}
            qrCodeTimer={qrCodeTimer}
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
