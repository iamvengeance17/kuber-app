import { DataTable } from 'react-native-paper';
import RNText from '../../../component/RNText';
import styles from './styles';
import { ServiceDataTypes } from '../../EditServiceRequests';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { View } from 'react-native';
import { color } from '../../../utils/constants/color';

const ServiceRequestCard: React.FC<{
    serviceRequestData: ServiceDataTypes;
    GoToEditServiceRequests: (ticketID: string) => void;
}> = ({ serviceRequestData, GoToEditServiceRequests }) => {
    return (
        <TouchableOpacity
            activeOpacity={0.8}
            key={serviceRequestData.id}
            style={styles.serviceRequestsCard}
            onPress={() => GoToEditServiceRequests(serviceRequestData.srId)}
        >
            <View style={styles.serviceRequestsCardLeftContent}>
                <View style={styles.flexCenter}>
                    <View style={styles.srIdWrapper}>
                        <RNText style={styles.srIdText}>
                            {serviceRequestData.srId}
                        </RNText>
                    </View>
                    <View
                        style={[
                            styles.priorityWrapper
                            // {backgroundColor:serviceRequestData.priority == 0 ? color.LIGHT_BLUE+20:serviceRequestData.priority == 1 ?color.LIGHT_BLUE+60:serviceRequestData.priority == 2 ? color.LIGHT_RED+20 : serviceRequestData.priority == 3 ? color.LIGHT_RED + 60 : serviceRequestData.priority == 4 ? color.LIGHT_RED :color.LIGHT_GREEN + 60}
                        ]}
                    >
                        <RNText style={styles.priorityText}>
                            {serviceRequestData.priority == 0
                                ? 'Low'
                                : serviceRequestData.priority == 1
                                ? 'Normal'
                                : serviceRequestData.priority == 2
                                ? 'High'
                                : serviceRequestData.priority == 3
                                ? 'Urgent'
                                : serviceRequestData.priority == 4
                                ? 'Immediate'
                                : 'NA'}
                        </RNText>
                    </View>
                </View>
                <View style={styles.srTitleWrapper}>
                    <RNText style={styles.titleText}>
                        {serviceRequestData.title}
                    </RNText>
                    <RNText style={styles.departmentText}>
                        {serviceRequestData.department.dept_name}
                    </RNText>
                    <RNText style={styles.srTypeText}>
                        {serviceRequestData.issues.title}
                    </RNText>
                </View>
            </View>

            <View style={styles.serviceRequestsCardRightContent}>
                <RNText style={styles.createdByText}>
                    {/* {serviceRequestData.created_by} */}
                    Jaydip Vidhate
                </RNText>
                <RNText style={styles.createdAtText}>
                    {serviceRequestData.created_at
                        .slice(0, 10)
                        .replace(/-/g, '/')}
                </RNText>
                <View style={[styles.priorityWrapper]}>
                    <RNText style={styles.priorityText}>
                        {serviceRequestData.status == 1
                            ? 'Closed'
                            : serviceRequestData.status == 0
                            ? 'Open'
                            : 'NA'}
                    </RNText>
                </View>
            </View>
        </TouchableOpacity>
    );
};
export default ServiceRequestCard;
