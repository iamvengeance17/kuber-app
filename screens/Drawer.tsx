import React, { useState } from 'react';
import { View, Text } from 'react-native';
import moment from 'moment';
import { TouchableOpacity } from 'react-native-gesture-handler';

const WeekDays = () => {
    const [monday, setMonday] = useState('');
    const [friday, setFriday] = useState('');

    const getWeekDays = () => {
        const today = moment();
        const monday = today.clone().startOf('week').add(1, 'day').format('ddd, MMM D');
        const friday = today.clone().startOf('week').add(5, 'day').format('ddd, MMM D');
        setMonday(monday);
        console.log(monday);
        setFriday(friday);
    }

    return (
        <View>
            <TouchableOpacity onPress={getWeekDays}>Button</TouchableOpacity>
            <Text>Monday: {monday}</Text>
            <Text>Friday: {friday}</Text>
        </View>
    )
}

export default WeekDays;
