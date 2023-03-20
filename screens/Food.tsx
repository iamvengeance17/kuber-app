import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    ImageBackground
} from 'react-native';
import { DataTable } from 'react-native-paper';
import DatePicker from 'react-native-date-picker';

const Food = () => {

    const [date, setDate] = useState(new Date())
    const [open, setOpen] = useState(false)


    return (
        <SafeAreaView>
            
            <ScrollView>
    
                <View
                    style={styles.tableView}
                >
                    <DataTable>
                        <DataTable.Header
                            style={styles.headerView}
                        >
                            <DataTable.Title
                                textStyle={styles.headerLunch}
                            >Lunch</DataTable.Title>
                        </DataTable.Header>
                        <DataTable.Row>
                            <DataTable.Cell>Item 1</DataTable.Cell>
                        </DataTable.Row>
                        <DataTable.Row>
                            <DataTable.Cell>Item 2</DataTable.Cell>
                        </DataTable.Row>
                        <DataTable.Row>
                            <DataTable.Cell>Item 3</DataTable.Cell>
                        </DataTable.Row>
                        <DataTable.Row>
                            <DataTable.Cell>Item 4</DataTable.Cell>
                        </DataTable.Row>
                        <DataTable.Row>
                            <DataTable.Cell>Item 5</DataTable.Cell>
                        </DataTable.Row>
                        <DataTable.Row>
                            <DataTable.Cell>Item 6</DataTable.Cell>
                        </DataTable.Row>
                        <DataTable.Row>
                            <DataTable.Cell>Item 7</DataTable.Cell>
                        </DataTable.Row>
                    </DataTable>

                </View>


                <View
                    style={styles.tableView}
                >

                    <DataTable>
                        <DataTable.Header
                            style={styles.headerDinnerView}
                        >
                            <DataTable.Title
                                textStyle={styles.headerDinner}
                            >Dinner</DataTable.Title>
                        </DataTable.Header>
                        <DataTable.Row>
                            <DataTable.Cell>Item 1</DataTable.Cell>
                        </DataTable.Row>
                        <DataTable.Row>
                            <DataTable.Cell>Item 2</DataTable.Cell>
                        </DataTable.Row>
                        <DataTable.Row>
                            <DataTable.Cell>Item 3</DataTable.Cell>
                        </DataTable.Row>
                        <DataTable.Row>
                            <DataTable.Cell>Item 4</DataTable.Cell>
                        </DataTable.Row>
                        <DataTable.Row>
                            <DataTable.Cell>Item 5</DataTable.Cell>
                        </DataTable.Row>
                        <DataTable.Row>
                            <DataTable.Cell>Item 6</DataTable.Cell>
                        </DataTable.Row>
                        <DataTable.Row>
                            <DataTable.Cell>Item 7</DataTable.Cell>
                        </DataTable.Row>
                    </DataTable>

                </View>
            </ScrollView>
            <TouchableOpacity
                style={styles.ButtonView}
            >
                <ImageBackground
                    source={require('../Images/plusButton.png')}
                    style={styles.ImgButton}

                >
                    <Text
                        style={styles.TextButton}
                    >+</Text>
                </ImageBackground>
            </TouchableOpacity>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    tableView: {
        margin: 20,
        backgroundColor: 'white'
    },
    headerView: {
        backgroundColor: '#FFDFAC'
    },
    headerLunch: {
        fontWeight: '400',
        fontSize: 16
    },
    headerDinner: {
        fontWeight: '400',
        fontSize: 16
    },
    headerDinnerView: {
        backgroundColor: '#BFDAFF'
    },
    ButtonView: {
        width: 60,
        position: 'absolute',
        right: 20,
        bottom: 20
    },
    ImgButton: {
        height: 60,
        width: 60,
        resizeMode: 'cover'
    },
    TextButton: {
        color: 'white',
        fontSize: 45,
        textAlign: 'center',
        fontWeight: '400',
        height: 60,
        width: 60,
    }
})

export default Food;