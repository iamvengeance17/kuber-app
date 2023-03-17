import React, { useState } from "react";
import { Image, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { RadioButtonProps, RadioGroup } from "react-native-radio-buttons-group";
import { DataTable } from 'react-native-paper';
import DatePicker from 'react-native-date-picker';
import moment from "moment";

const History = () => {

    const [date, setDate] = useState(new Date())
    const [open, setOpen] = useState(false)

    const [radiobutton, setRadioButton] = useState<RadioButtonProps[]>([

        {
            id: '1',
            label: 'Dinner',
            value: 'Dinner'
        }
    ]);

    function onPressRadioButton(radioButtonsArray: RadioButtonProps[]) {
        setRadioButton(radioButtonsArray);
    }

    return (
        <SafeAreaView
            style={styles.mainView}
        >
            <View
                style={styles.textOrder}
            >
                <Text>Order Type</Text>
            </View>
            <RadioGroup
                radioButtons={radiobutton}
                onPress={onPressRadioButton}
                containerStyle={styles.containerView}
            />
            <View
                style={styles.textOrder}
            >
                <Text>Order date</Text>
            </View>

            <View
                style={styles.ButtonImg}
            >
                <View
                    style={styles.TextImg}
                >
                    <TextInput
                        placeholder="Searchdate"
                        textAlign="center"
                        style={styles.inputText}
                        onPressIn={() => setOpen(true)}
                    />
                    <TouchableOpacity
                        onPress={() => setOpen(true)}
                    >
                        <Image
                            source={require('../Images/calender.png')}
                            style={styles.calenderView}
                        />
                    </TouchableOpacity>
                </View>
                <View
                    style={styles.TextImg1}
                >
                    <TextInput
                        placeholder="Searchdate"
                        textAlign="center"
                        style={styles.inputText}
                        onPressIn={() => setOpen(true)}
                    />
                    <TouchableOpacity
                        onPress={() => setOpen(true)}
                    >
                        <Image
                            source={require('../Images/calender.png')}
                            style={styles.calenderView}
                        />
                    </TouchableOpacity>
                </View>
            </View>
            <DatePicker
                modal
                open={open}
                date={date}
                onConfirm={(date) => {
                    setOpen(false)
                    setDate(date)
                    console.log(moment.utc(date).format('DD/MM/YYYY'));
                }}
                onCancel={() => {
                    setOpen(false)
                }}
                mode='date'
            />
            <View
                style={styles.tableView}
            >
                <DataTable>
                    <DataTable.Header>
                        <DataTable.Title>Date</DataTable.Title>
                        <DataTable.Title>Order ID</DataTable.Title>
                    </DataTable.Header>
                    <DataTable.Row>
                        <DataTable.Cell>19/3/2023</DataTable.Cell>
                        <DataTable.Cell>12345678</DataTable.Cell>
                    </DataTable.Row>
                    <DataTable.Row>
                        <DataTable.Cell>19/3/2023</DataTable.Cell>
                        <DataTable.Cell>12345678</DataTable.Cell>
                    </DataTable.Row>
                    <DataTable.Row>
                        <DataTable.Cell>19/3/2023</DataTable.Cell>
                        <DataTable.Cell>12345678</DataTable.Cell>
                    </DataTable.Row>
                    <DataTable.Row>
                        <DataTable.Cell>19/3/2023</DataTable.Cell>
                        <DataTable.Cell>12345678</DataTable.Cell>
                    </DataTable.Row>
                </DataTable>
            </View>
            <TouchableOpacity
                style={styles.ButtonView}
            >
                <Text
                    style={styles.ButtonText}
                >Click to order</Text>
            </TouchableOpacity>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    mainView: {
        backgroundColor: '#F8F8F8',
        flex: 1
    },
    containerView: {
        flexDirection: 'row'
    },
    calenderView: {
        padding: 10,
        height: 50,
        width: 50,
        marginLeft: 5
    },
    inputText: {
        borderWidth: 1,
        borderColor: '#58B99D',
        width: 120,
        height: 50,
        borderRadius: 5,
        backgroundColor: '#ffffff'
    },
    TextImg: {
        flexDirection: 'row',
        justifyContent: 'flex-start'
    },
    ButtonImg: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        margin: 16
    },
    TextImg1: {
        flexDirection: 'row',
        justifyContent: 'flex-end'
    },
    textOrder: {
        margin: 16
    },
    tableView: {
        margin: 20,
        borderWidth: 1,
        borderRadius: 5,
        backgroundColor: 'white'
    },
    ButtonView: {
        borderWidth: 2,
        width: 100,
        height: 30,
        borderRadius: 5,
        alignSelf: 'center',
        padding: 4,
        borderColor: '#58B99D',
        backgroundColor: '#58B99D'
    },
    ButtonText: {
        textAlignVertical: 'center',
        textAlign: 'center',
        color: '#ffffff'
    }
})

export default History;