import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    View,
    TouchableOpacity,
    TextInput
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
    GoToEditServiceRequests: () => void;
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
           
                <View style={{ width: '100%'}}>
                    <View style={styles.tableTitleWrapper}>
                        <View
                            style={[ { width: 100 }]}
                        >
                            <RNText style={[styles.tableTitleText]}>
                                Ticket No
                            </RNText>
                        </View>
                            <RNText style={styles.tableTitleText}>Title</RNText>
                    </View>
                    <DataTable style={{ width: '100%' }}>
                        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                            {items.map((item) => (
                                <TouchableOpacity key={item.key}
                                    style={{
                                        flexDirection: 'row',
                                        paddingHorizontal: 10
                                    }}
                                    onPress={() => GoToEditServiceRequests()}
                                >
                                    <View
                                        style={[
                                            styles.tableValueTextWrapper,
                                            {
                                                width: 100
                                            }
                                        ]}
                                    >
                                        <RNText style={[styles.tableValueText]}>
                                            {item.TicketNo}
                                        </RNText>
                                    </View>
                                    <View
                                        style={[styles.tableValueTextWrapper]}
                                    >
                                        <RNText style={[styles.tableValueText]}>
                                            {item.Title}
                                        </RNText>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </DataTable>
                </View>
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
