import React, { useEffect, useState } from 'react';
import { httpGet } from '../../utils/http';
import moment from 'moment';
import FoodView from './FoodView';
import { stringText } from '../../utils/constants/stringsText';
import { navigationStringText } from '../../utils/constants/navigationStringText';
import { useDispatch, useSelector } from "react-redux";
import { fetchFoodMenuData, foodMenuData } from '../../services/slice/foodslice';
import RNActivityIndicator from '../../component/Loader';
import { SafeAreaView } from 'react-native';


export type Props = {
    navigation: any
}

const FoodScreen = (props: Props) => {

    const dispatch = useDispatch();
    const { isLoading, error, foodMenu } = useSelector(foodMenuData)

    const { navigation } = props;
    const [fetching, setFetching] = useState<boolean>(false);
    const [datalunch, setDataLunch] = useState<Array<any>>([]);
    const [dataDinner, setDataDinner] = useState<Array<any>>([]);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);
    const [dateArray, setDateArray] = useState<Date>(new Date());

    let ListviewRef;

    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    useEffect(() => {
        if (foodMenu) {
            const LunchData =foodMenu[0]?.menu_launch.split(',');
            const trimedLunchData = LunchData?.map((strLunch: string) => strLunch.trim() );
            const DinnerData = foodMenu[0]?.menu_dinner?.split(',');
            const trimedDinnerData = DinnerData?.map((strDinner: string) => strDinner.trim());
            setDataLunch(trimedLunchData);
            setDataDinner(trimedDinnerData);        
            setFetching(isLoading);
        }
    }, [foodMenu,isLoading]);
    useEffect(()=>{
        if (error){
            errorHandlerClicked(true,error?.message)
        }
    },[error])
    
    useEffect(() => {
        // setFetching(true);
        if (dateArray !== undefined) {
            dispatch(fetchFoodMenuData(`/food_menu?from_date=${moment(dateArray).format('YYYY-MM-DD')}&to_date=${moment(dateArray).format('YYYY-MM-DD')}`) as any)
            // httpGet(
            //     `/food_menu?from_date=${moment(dateArray).format(
            //         'YYYY-MM-DD'
            //     )}&to_date=${moment(dateArray).format('YYYY-MM-DD')}`
            // )
            //     .then((response: any) => {
            //         const LunchData =
            //             JSON.parse(response)?.data?.[0]?.menu_launch.split(',');

            //         const trimedLunchData = LunchData?.map((strLunch: string) =>
            //             strLunch.trim()
            //         );

            //      const DinnerData = JSON.parse(response)?.data?.[0]?.menu_dinner?.split(',');

            //      const trimedDinnerData = DinnerData?.map(
            //          (strDinner: string) => strDinner.trim()
            //                      );

            //         setDataLunch(trimedLunchData);
            //         setDataDinner(trimedDinnerData);
            //         setFetching(false);
            //     })
            //     .catch((err) => {
            //         setFetching(false);
            //         if (
            //             err?.response?.data?.message !== undefined &&
            //             err?.response?.data?.message !== null &&
            //             err?.response?.data?.message !== ''
            //         ) {
            //             errorHandlerClicked(true, err?.response?.data?.message);
            //         } else {
            //             errorHandlerClicked(
            //                 true,
            //                 `${stringText.SomethingWentwrong}`
            //             );
            //             }
            //         });
        }
    }, [dateArray]);

    const GoToOrder = () => {
        navigation.navigate(navigationStringText.DinnerOrder);
    };

    const dayIncreament = () => {
        var dataI = dateArray;
        var i = dataI.valueOf() + 86400000;
        dataI = new Date(i);
        setDateArray(dataI);
    };

    const dayDecreament = () => {
        var dataI = dateArray;
        var i = dataI.valueOf() - 86400000;
        dataI = new Date(i);
        setDateArray(dataI);
    };

    const dateArraySplit = dateArray?.toDateString()?.split(' ');

    const getFullDayName = (day: string) => {
        var dayString: string = '';
        if (day === 'Mon') {
            dayString = 'Monday';
        } else if (day === 'Tue') {
            dayString = 'Tuesday';
        } else if (day === 'Wed') {
            dayString = 'Wednesday';
        } else if (day === 'Thu') {
            dayString = 'Thursday';
        } else if (day === 'Fri') {
            dayString = 'Friday';
        } else if (day === 'Sat') {
            dayString = 'Saturday';
        } else if (day === 'Sun') {
            dayString = 'Sunday';
        }
        return dayString;
    };

    const getFullMonthName = (month: string) => {
        var monthString: string = '';
        if (month === 'Jan') {
            monthString = 'January';
        } else if (month === 'Feb') {
            monthString = 'February';
        } else if (month === 'Mar') {
            monthString = 'March';
        } else if (month === 'Apr') {
            monthString = 'April';
        } else if (month === 'May') {
            monthString = 'May';
        } else if (month === 'Jun') {
            monthString = 'June';
        } else if (month === 'Jul') {
            monthString = 'July';
        } else if (month === 'Aug') {
            monthString = 'August';
        } else if (month === 'Sep') {
            monthString = 'September';
        } else if (month === 'Oct') {
            monthString = 'October';
        } else if (month === 'Nov') {
            monthString = 'Novembar';
        } else if (month === 'Dec') {
            monthString = 'December';
        }
        return monthString;
    };

    return (
        <SafeAreaView style={{flex:1}}>
                <FoodView
                    dateArray={dateArray}
                    dayDecreament={dayDecreament}
                    getFullDayName={getFullDayName}
                    dateArraySplit={dateArraySplit}
                    getFullMonthName={getFullMonthName}
                    dayIncreament={dayIncreament}
                    datalunch={datalunch}
                    dataDinner={dataDinner}
                    fetching={fetching}
                    GoToOrder={GoToOrder}
                    errorHandlerVisibility={errorHandlerVisibility}
                    errorHandlerMessage={errorHandlerMessage}
                    errorHandlerClicked={errorHandlerClicked}
                />
            <RNActivityIndicator animating={fetching} />
        </SafeAreaView>
    );
};

export default FoodScreen;
