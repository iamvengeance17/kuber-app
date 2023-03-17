import React, {useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { DataTable } from 'react-native-paper';

const Food = ()=>{


    return(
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
        </SafeAreaView>
    )
}

const styles=StyleSheet.create({
    tableView: {
        margin: 20,
        borderWidth: 1,
        
        backgroundColor: 'white'
    },
    headerView:{
        backgroundColor:'#FFDFAC'
    },
    headerLunch:{
        fontWeight:'400',
        fontSize:16
    },
    headerDinner:{
        fontWeight:'400',
        fontSize:16
    },
    headerDinnerView:{
        backgroundColor:'#BFDAFF'
    }
})

export default Food;