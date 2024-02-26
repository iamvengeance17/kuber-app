import React, { useState, SetStateAction, Dispatch } from 'react';
import { View, TouchableOpacity } from 'react-native';
import RNText from '../../component/RNText';
import styles from './style';
import Entypo from 'react-native-vector-icons/Entypo';
import { color } from '../../utils/constants/color';
import ActionStatusPopUpView from '../ActionStatusPopUp/ActionStatusPopUpView';
import { stringText } from '../../utils/constants/stringsText';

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
    const [message,setMessage] = useState<string>("")

    return (
        <View style={{ paddingHorizontal: 16 }}>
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
                                </>
                            ) : data.status == 1 ? (
                                <>
                                    <RNText style={{ color: color.DARK_GREEN }}>
                                        Accepted
                                    </RNText>
                                </>
                            ) : (
                                <>
                                    <RNText style={{ color: color.DARK_RED }}>
                                        Rejected
                                    </RNText>
                                </>
                            )}
                        </View>
                    </View>
                    <View style={styles.srTitleWrapper}>
                        <RNText style={styles.titleText}>{data.name}</RNText>
                        <RNText style={styles.srTypeText}>
                        Start: {data.leave_start_date
                                .slice(0, 10)
                                .replace(/-/g, '/')}
                        </RNText>
                        <RNText style={styles.srTypeText}>
                        End: {data.leave_end_date
                                .slice(0, 10)
                                .replace(/-/g, '/')}
                        </RNText>
                    </View>
                </View>
                {data.status == 0 && (
                    <View style={styles.serviceRequestsCardRightContent}>
                        <TouchableOpacity
                            onPress={() => (
                                setPopupVisibility(!popupVisibility),
                                setEmpName(data.name),
                                setMessage(stringText.AreYouSureWantToReject)
                            )}
                            style={[styles.priorityWrapper]}
                        >
                            <Entypo
                                name="cross"
                                style={{
                                    color: color.DARK_RED,
                                    marginRight: 10
                                }}
                                size={20}
                            />
                            <RNText style={{ color: color.DARK_RED }}>
                                Reject
                            </RNText>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => (
                                setPopupVisibility(!popupVisibility),
                                setEmpName(data.name),
                                setMessage(stringText.AreYouSureWantToAccept)
                            )}
                            style={[styles.priorityWrapper]}
                        >
                            <Entypo
                                name="check"
                                style={{
                                    color: color.DARK_GREEN,
                                    marginRight: 10
                                }}
                                size={20}
                            />
                            <RNText style={{ color: color.DARK_GREEN }}>
                                Accept
                            </RNText>
                        </TouchableOpacity>
                    </View>
                )}
                {data.status == 1 && (
                    <TouchableOpacity
                        onPress={() => (
                            setPopupVisibility(!popupVisibility),
                            setEmpName(data.name),
                            setMessage(stringText.AreYouSureWantToReject)
                        )}
                        style={[styles.priorityWrapper]}
                    >
                        <Entypo
                            name="cross"
                            style={{
                                color: color.DARK_RED,
                                marginRight: 10
                            }}
                            size={20}
                        />
                        <RNText style={{ color: color.DARK_RED }}>
                            Reject
                        </RNText>
                    </TouchableOpacity>
                )}
                {data.status !== 1 && data.status !== 0 && (
                    <TouchableOpacity
                        onPress={() => (
                            setPopupVisibility(!popupVisibility),
                            setEmpName(data.name),
                            setMessage(stringText.AreYouSureWantToAccept)
                        )}
                        style={[styles.priorityWrapper]}
                    >
                        <Entypo
                            name="check"
                            style={{
                                color: color.DARK_GREEN,
                                marginRight: 10
                            }}
                            size={20}
                        />
                        <RNText style={{ color: color.DARK_GREEN }}>
                            Accept
                        </RNText>
                    </TouchableOpacity>
                )}
                <ActionStatusPopUpView
                    setActionPopupVisibility={setPopupVisibility}
                    visible={popupVisibility}
                    navigation={navigation}
                    employeeName={empName}
                    message={message}
                />
            </View>
        </View>
    );
};
export default DRsOnLeavesCard;
