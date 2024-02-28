import React, { useState } from 'react';
import {
    FlatList,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    View
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import styles from './styles';
import { color } from '../../../utils/constants/color';
import ServiceRequestCard from './ServiceRequestCard';
import { ServiceDataTypes } from '../../EditServiceRequests';
import SearchBar from '../../../component/SearchBar';
import { Dropdown } from 'react-native-element-dropdown';
import { stringText } from '../../../utils/constants/stringsText';
import Spinner from '../../../component/Loader';
import ErrorHandlerPopup from '../../../component/ErrorHandlerPopup';

const statusTypeData = [
    { label: 'All', value: -1 },
    { label: 'Closed', value: 1 },
    { label: 'Open', value: 0 }
];

const priorityTypeData = [
    { label: 'All', value: -1 },
    { label: 'Low', value: 0 },
    { label: 'Normal', value: 1 },
    { label: 'High', value: 2 },
    { label: 'Urgent', value: 3 },
    { label: 'Immediate', value: 4 }
];

export type Props = {
    GoToEditServiceRequests: (srData?: {}) => void;
    GoToAddServiceRequests: () => void;
    serviceData: [ServiceDataTypes];
    queryStr: string;
    handelOnChange: (value: string) => void;
    handelOnChangeStatus: (value: number) => void;
    handelOnChangePriority: (value: number) => void;
    fetching: boolean;
    errorHandlerVisibility: boolean;
    errorHandlerMessage: string;
    errorHandlerClicked: (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => void;
    handelOnScrollEnd: () => void;
    handleRefresh: () => void;
    isRefreshing:boolean;
};

const ServiceRequestsView = (props: Props) => {
    const [status, setStatus] = useState('');
    const [priority, setPriority] = useState('');
    const {
        GoToEditServiceRequests,
        GoToAddServiceRequests,
        serviceData,
        handelOnChange,
        queryStr,
        handelOnChangeStatus,
        handelOnChangePriority,
        fetching,
        errorHandlerVisibility,
        errorHandlerMessage,
        errorHandlerClicked,
        handelOnScrollEnd,
        handleRefresh,isRefreshing
    } = props;


    const MemoizedServiceRequestCard = React.memo(ServiceRequestCard);

    const renderItem = ({ item }: any) => (
      <MemoizedServiceRequestCard
        serviceRequestData={item}
        GoToEditServiceRequests={GoToEditServiceRequests}
      />
    );

    return (
        <SafeAreaView style={styles.mainSafeAreaView}>
            <View style={{ paddingTop: 16, paddingHorizontal: 16 }}>
                <SearchBar handelOnChange={handelOnChange} value={queryStr} />
                <View style={styles.filterWrapper}>
                    <Dropdown
                        style={styles.dropDown}
                        data={statusTypeData}
                        placeholderStyle={{ color: color.BLACK }}
                        itemTextStyle={{ color: color.BLACK }}
                        selectedTextStyle={{ color: color.BLACK }}
                        maxHeight={600}
                        value={status}
                        labelField="label"
                        valueField="value"
                        placeholder={stringText.FilterStatus}
                        onChange={(item) =>
                            handelOnChangeStatus(Number(item.value))
                        }
                    />
                    <Dropdown
                        style={styles.dropDown}
                        data={priorityTypeData}
                        placeholderStyle={{ color: color.BLACK }}
                        itemTextStyle={{ color: color.BLACK }}
                        selectedTextStyle={{ color: color.BLACK }}
                        maxHeight={600}
                        value={priority}
                        labelField="label"
                        valueField="value"
                        placeholder={stringText.FilterPriority}
                        onChange={(item) =>
                            handelOnChangePriority(Number(item.value))
                        }
                    />
                </View>
            </View>

            <FlatList
                data={serviceData}
                renderItem={renderItem}
                keyExtractor={(item:any) => item.id}
                onScrollEndDrag={handelOnScrollEnd}
                style={styles.serviceRequestsCardWrapper}
                showsVerticalScrollIndicator={false}
                refreshing={isRefreshing}

                onRefresh={handleRefresh}

            />
            <TouchableOpacity
                style={styles.ButtonView}
                onPress={() => GoToAddServiceRequests()}
            >
                <Ionicons name="add" size={24} color={color.WHITE} />
            </TouchableOpacity>
            <Spinner animating={fetching} />
            <ErrorHandlerPopup
                visible={errorHandlerVisibility}
                errorHandlerMessage={errorHandlerMessage}
                errorHandlerClicked={errorHandlerClicked}
            />
        </SafeAreaView>
    );
};

export default ServiceRequestsView;
