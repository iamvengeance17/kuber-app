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
import ServiceData from "../../../utils/constants/ServiceRequestsData.json"

export type Props = {
    GoToEditServiceRequests: (ticketID?:string) => void;
    GoToAddServiceRequests:() => void
};
const ServiceRequestsView = (props: Props) => {
    const { GoToEditServiceRequests,GoToAddServiceRequests } = props;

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

            <View style={{ width: '100%' }}>
                <View style={styles.tableTitleWrapper}>
                    <RNText style={[styles.tableTitleText,{
                                            width: 100
                                        }]}>Ticket No</RNText>
                    <RNText style={styles.tableTitleText}>Title</RNText>
                </View>
                <DataTable style={{ width: '100%' }}>
                    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                        {ServiceData.data.data.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={{
                                    flexDirection: 'row',
                                    paddingHorizontal: 10
                                }}
                                onPress={() => GoToEditServiceRequests(item.srId)}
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
                                        {item.srId}
                                    </RNText>
                                </View>
                                <View style={[styles.tableValueTextWrapper]}>
                                    <RNText style={[styles.tableValueText]}>
                                        {item.title}
                                    </RNText>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </DataTable>
            </View>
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
