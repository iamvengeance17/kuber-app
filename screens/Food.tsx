import React from 'react';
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

const Food = (props: any) => {
    const { navigation } = props

    const GoToOrder = () => {
        navigation.navigate('PlaceOrder')
    }

    return (
        <SafeAreaView>
            <View>
            </View>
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
                onPress={() => GoToOrder()}
            >
                <ImageBackground
                    source={require('../Images/plusButton.png')}
                    style={styles.ImgButton}
                >
                    <Text
                        style={styles.TextButton}
                    >Tap to order</Text>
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
        fontSize: 15,
        textAlign: 'center',
        fontWeight: '400',
        height: 60,
        width: 60,
        marginTop: 10
    },
    imgHistory: {
        height: 20,
        width: 20,
        borderWidth: 1,
        borderColor: 'red',
    }
})

export default Food;