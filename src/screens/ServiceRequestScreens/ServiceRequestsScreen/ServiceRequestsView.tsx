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
import ServisesData from "../../../utils/constants/ServiceRequestsData.json"

export type Props = {
    GoToEditServiceRequests: (ticketID?:string) => void;
    GoToAddServiceRequests:() => void
};

//remove it after api intigartion

const ServiceRequestsView = (props: Props) => {
    const { GoToEditServiceRequests,GoToAddServiceRequests } = props;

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
                        {ServisesData.data.data.map((item) => (
                            <TouchableOpacity key={item.id}
                                onPress={() => GoToEditServiceRequests(item.srId)}
                            >
                                <DataTable.Row key={item.id}>
                                    <TableValueRow title={item.srId} />
                                    <TableValueRow title={item.title} />
                                    <TableValueRow title={item.department.dept_name} />
                                    <TableValueRow title={item.issues.title} />
                                    <TableValueRow title={item.priority.toString()} />
                                    <TableValueRow title={item.status.toString()} />
                                    <TableValueRow title={item.created_by.toString()} />
                                    <TableValueRow title={item.created_at} />
                                    <TableValueRow title={item.dueBy} />
                                </DataTable.Row>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </DataTable>
            </ScrollView>
            <TouchableOpacity
                style={styles.ButtonView}
                onPress={() => GoToAddServiceRequests()}
            >
                <Ionicons name="add" size={24} color={color.WHITE} />
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default ServiceRequestsView;
