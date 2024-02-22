import React, { useState, SetStateAction, Dispatch } from 'react';
import { View, TouchableOpacity } from 'react-native';
import RNText from '../../component/RNText';
import styles from './style';
import Entypo from 'react-native-vector-icons/Entypo';
import { color } from '../../utils/constants/color';
import ActionStatusPopUpView from '../ActionStatusPopUp/ActionStatusPopUpView';

export type Props = {
    navigation: any;
    setStatus: Dispatch<SetStateAction<string>>;
    status: string;
    setMonth: Dispatch<SetStateAction<string>>;
    setActionPopupVisibility: Dispatch<SetStateAction<boolean>>;
    month: string;
    actionButtonClicked: (isVisible: boolean) => void;
    isVisible: boolean;
    data: {
        desc: string;
        id: number;
        id_employee: number;
        id_leave_type: number;
        leave_end_date: string;
        leave_start_date: string;
        name: string;
        service_request_id: number;
        status: number;
    };
};

const DRsOnLeavesCard = (props: Props) => {
    const {
        navigation,
        isVisible,
        status,
        setStatus,
        month,
        setMonth,
        actionButtonClicked,
        setActionPopupVisibility,
        data
    } = props;
    const [popupVisibility, setPopupVisibility] = useState<boolean>(false);
    const [empName, setEmpName] = useState<string>('');

    return (
        <View style={styles.serviceRequestsCard}>
            <View style={styles.serviceRequestsCardLeftContent}>
                <View style={styles.flexCenter}>
                    <View style={styles.srIdWrapper}>
                        <RNText style={styles.srIdText}>
                            {data.id_employee}
                        </RNText>
                    </View>
                    <View style={[styles.priorityWrapper]}>
                        {data.status == 0 ? (
                            <>
                                <RNText style={{ color: color.BLACK }}>
                                    Pending
                                </RNText>
                                {/* <Entypo
                                    name="icloud"
                                    style={{ color: color.BLACK }}
                                    size={20}
                                /> */}
                            </>
                        ) : data.status == 1 ? (
                            <>
                                <RNText style={{ color: color.DARK_GREEN }}>
                                    Accepted
                                </RNText>
                                {/* <Entypo
                                    name="check"
                                    style={{ color: color.DARK_GREEN }}
                                    size={20}
                                /> */}
                            </>
                        ) : (
                            <>
                                <RNText style={{ color: color.DARK_RED }}>
                                    Rejected
                                </RNText>
                                {/* <Entypo
                                    name="cross"
                                    style={{ color: color.DARK_RED }}
                                    size={20}
                                /> */}
                            </>
                        )}
                    </View>
                </View>
                <View style={styles.srTitleWrapper}>
                    <RNText style={styles.titleText}>{data.name}</RNText>
                    <RNText style={styles.departmentText}>
                        {data.leave_start_date.slice(0, 10).replace(/-/g, '/')}
                    </RNText>
                    <RNText style={styles.srTypeText}>
                        {data.leave_end_date.slice(0, 10).replace(/-/g, '/')}
                    </RNText>
                </View>
            </View>

            <View style={styles.serviceRequestsCardRightContent}>
                <TouchableOpacity
                    onPress={() => (
                        setPopupVisibility(!popupVisibility),
                        setEmpName(data.name)
                    )}
                    style={[styles.priorityWrapper]}
                >
                    <Entypo
                        name="cross"
                        style={{ color: color.DARK_RED }}
                        size={20}
                    />
                    <RNText style={{ color: color.DARK_RED }}>Reject</RNText>
                </TouchableOpacity>
            </View>
            <ActionStatusPopUpView
                setActionPopupVisibility={setPopupVisibility}
                visible={popupVisibility}
                navigation={navigation}
                employeeName={empName}
            />
        </View>
    );
};
export default DRsOnLeavesCard;
