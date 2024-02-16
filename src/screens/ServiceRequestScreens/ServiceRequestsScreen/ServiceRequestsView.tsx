import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    View,
    TouchableOpacity,
    TextInput,
    ImageBackground
} from 'react-native';
import { DataTable } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Spinner from '../../../component/Loader';
import { FlatList } from 'react-native-gesture-handler';
import ErrorHandlerPopup from '../../../component/ErrorHandlerPopup';
import styles from './styles';
import { color } from '../../../utils/constants/color';
import { stringText } from '../../../utils/constants/stringsText';
import RNText from '../../../component/RNText';
import RNImage from '../../../component/RNImage';

export type Props = {
    GoToEditServiceRequests: (ticketID?:string) => void;
};

//remove it after api intigartion
const items = [
    {
        key: 1,
        TicketNo: 'TSR #111111',
        Title: 'Kuber App Front End Repository Acce',
        Department: 'Infrastructure Team',
        ISSUEType: 'Other',
        PRIORITY: 'Immediate',
        STATUS: 'Closed',
        RAISEDBy: 'Jaydip Vidhate',
        RAISEDOn: '14/02/2024',
        DUEBy: '14/02/2024	'
    },
    {
        key: 2,
        TicketNo: 'TSR #111111',
        Title: 'Kuber App Front End Repository Acce',
        Department: 'Infrastructure Team',
        ISSUEType: 'Other',
        PRIORITY: 'Immediate',
        STATUS: 'Closed',
        RAISEDBy: 'Jaydip Vidhate',
        RAISEDOn: '14/02/2024',
        DUEBy: '14/02/2024	'
    },
    {
        key: 3,
        TicketNo: 'TSR #111111',
        Title: 'Kuber App Front End Repository Acce',
        Department: 'Infrastructure Team',
        ISSUEType: 'Other',
        PRIORITY: 'Immediate',
        STATUS: 'Closed',
        RAISEDBy: 'Jaydip Vidhate',
        RAISEDOn: '14/02/2024',
        DUEBy: '14/02/2024	'
    }
];

const ServiceRequestsView = (props: Props) => {
    const { GoToEditServiceRequests } = props;

    const TableRow: React.FC<{ title: string }> = ({ title }) => {
        return (
            <DataTable.Title style={styles.tableTitleWrapper}>
                <RNText style={styles.tableTitleText}>{title}</RNText>
            </DataTable.Title>
        );
    };

    const TableValueRow: React.FC<{ title: string }> = ({ title }) => {
        return (
            <DataTable.Cell style={styles.tableValueTextWrapper}>
                <RNText style={styles.tableValueText}>{title}</RNText>
            </DataTable.Cell>
        );
    };

    return (
        <SafeAreaView style={styles.mainSafeAreaView}>
            <View style={styles.SearchServiceRequestButtonText}>
                <Ionicons name="search" color={color.DARK_BLUE} size={24} />
                <TextInput
                    placeholder={stringText.SearchByTitle}
                    placeholderTextColor={color.ACCENT_BLUE}
                    style={styles.ServiceRequestButtonText}
            />
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <DataTable>
                    <DataTable.Header
                        style={{ backgroundColor: color.ACCENT_BLUE }}
                    >
                        <TableRow title="Ticket No" />
                        <TableRow title="Title" />
                        <TableRow title="Department" />
                        <TableRow title="ISSUE TYPE" />
                        <TableRow title="PRIORITY" />
                        <TableRow title="STATUS" />
                        <TableRow title="RAISED BY" />
                        <TableRow title="RAISED ON" />
                        <TableRow title="DUE BY" />
                    </DataTable.Header>
                    <ScrollView>
                        {items.map((item) => (
                            <TouchableOpacity key={item.key}
                                onPress={() => GoToEditServiceRequests(item.TicketNo)}
                            >
                                <DataTable.Row key={item.key}>
                                    <TableValueRow title={item.TicketNo} />
                                    <TableValueRow title={item.Title} />
                                    <TableValueRow title={item.Department} />
                                    <TableValueRow title={item.ISSUEType} />
                                    <TableValueRow title={item.PRIORITY} />
                                    <TableValueRow title={item.STATUS} />
                                    <TableValueRow title={item.RAISEDBy} />
                                    <TableValueRow title={item.RAISEDOn} />
                                    <TableValueRow title={item.DUEBy} />
                                </DataTable.Row>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </DataTable>
            </ScrollView>
            <TouchableOpacity
                style={styles.ButtonView}
                onPress={() => GoToEditServiceRequests()}
            >
                <Ionicons name="add" size={24} color={color.WHITE} />
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default ServiceRequestsView;
