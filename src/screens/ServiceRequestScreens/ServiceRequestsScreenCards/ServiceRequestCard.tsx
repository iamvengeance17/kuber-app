import RNText from '../../../component/RNText';
import styles from './styles';
import { ServiceDataTypes } from '../../EditServiceRequests';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { View } from 'react-native';
import { color } from '../../../utils/constants/color';
import Ionic from 'react-native-vector-icons/FontAwesome5';
import { httpGet } from '../../../utils/http';
import { stringText } from '../../../utils/constants/stringsText';

const statusData = [
    { label: "Open", value: 1 },
    { label: "In progress", value: 2 },
    { label: "Won't fix", value: 4 },
    { label: "Closed", value: 5 },
    { label: "Re-open", value: 6 }
];

const ServiceRequestCard: React.FC<{
    serviceRequestData: ServiceDataTypes;
    GoToEditServiceRequests: (srId: string) => void;
}> = ({ serviceRequestData, GoToEditServiceRequests }) => {


    return (
        <View
            key={serviceRequestData?.id}
            style={{ paddingHorizontal: 16 }}
        >
            <View style={styles.serviceRequestsCard}>
                <RNText style={[styles.titleText,{paddingLeft:12,paddingBottom:5}]}>
                   {serviceRequestData?.title} 
                </RNText>
                <View style={{
                    flexDirection: 'row', flex: 1, gap: 10,
                    paddingHorizontal: 12,
                    paddingTop:5,
                    alignItems: 'center',
                }}>
                    <View style={styles.flexCenter}>
                        <View style={styles.srIdWrapper}>
                            <RNText style={styles.srIdText}>
                                {serviceRequestData?.srId}
                            </RNText>
                        </View>
                        <View style={[styles.priorityWrapper]}>
                            <RNText style={styles.priorityText}>
                                {serviceRequestData?.priority == 0
                                    ? 'Low'
                                    : serviceRequestData?.priority == 1
                                        ? 'Normal'
                                        : serviceRequestData?.priority == 2
                                            ? 'High'
                                            : serviceRequestData?.priority == 3
                                                ? 'Urgent'
                                                : serviceRequestData?.priority == 4
                                                    ? 'Immediate'
                                                    : 'NA'}
                            </RNText>
                        </View>
                    </View>

                    <View style={styles.lineBreak} />
                    <View style={styles.srTitleWrapper}>
                        <RNText style={styles.srTypeText}>
                            {serviceRequestData?.department?.dept_name}
                        </RNText>
                        <RNText style={styles.srTypeText}>
                            {serviceRequestData?.issues?.title}
                        </RNText>
                    </View>
                    <View style={styles.lineBreak} />
                    <View style={styles.serviceRequestsCardRightContent}>

                        <View
                            style={[
                                styles.priorityWrapper,
                                {
                                    opacity:
                                        serviceRequestData?.status != 1 ? 0.4 : 1
                                }
                            ]}
                        >
                            <RNText style={styles.priorityText}>
                                {/* {serviceRequestData?.status == 1 ? 'Open' : 'Closed'} */}
                                {statusData[statusData.findIndex((val: any) => val.value == serviceRequestData?.status)]?.label}
                            </RNText>
                        </View>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => GoToEditServiceRequests(serviceRequestData.id)}
                            style={{ gap: 10, paddingHorizontal: 12 }}
                        >
                            <View style={[styles.flexRow, { opacity: 0.6, marginTop: 8 }]}>
                                <RNText style={styles.createdAtText}>View More</RNText>
                                <Ionic name="greater-than" color={color.ACCENT_BLUE} />
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
};
export default ServiceRequestCard;
