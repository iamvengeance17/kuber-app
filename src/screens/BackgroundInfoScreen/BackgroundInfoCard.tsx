import React from "react";
import { View } from "react-native";
import { styles } from "./styles"
import RNText from "../../component/RNText";

type props={
    data:any
}

const BackgroundInfoCard:React.FC<props>=({data})=>{
    return(
        <View
            key={data?.id}
            style={{ paddingHorizontal: 16 }}
        >
            <RNText style={{color:"#000000"}}>
                {data.course_of_study}
            </RNText>
            {/* <View style={styles.card}>
                <View style={styles.cardLeftContent}>
                    <View style={styles.flexCenter}>
                        <View style={styles.idWrapper}>
                            <RNText style={styles.idText}>
                                {data?.srId}
                            </RNText>
                        </View>
                    </View>
                    <View style={styles.srTitleWrapper}>
                        <RNText style={styles.titleText}>
                            {serviceRequestData?.title}
                        </RNText>
                        <RNText style={styles.srTypeText}>
                            {serviceRequestData?.department?.dept_name}
                        </RNText>
                        <RNText style={styles.srTypeText}>
                            {serviceRequestData?.issues?.title}
                        </RNText>
                    </View>
                </View>
                <View style={styles.lineBreak} />
                <View style={styles.serviceRequestsCardRightContent}>
                    <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => GoToEditServiceRequests(serviceRequestData.id)}
                        style={{gap:10,paddingHorizontal:12}}
                    >
                    <View
                        style={[
                            styles.priorityWrapper,
                            {
                                opacity:
                                    serviceRequestData?.status == 1 ? 0.4 : 1
                            }
                        ]}
                    >
                        <RNText style={styles.priorityText}>
                            {serviceRequestData?.status == 0 ? 'Open' : 'Closed'}
                        </RNText>
                    </View>
                    <View style={[styles.flexRow, { opacity: 0.6 }]}>
                        <RNText style={styles.createdAtText}>View More</RNText>
                        <Ionic name="chevron-forward" color={color.BLACK} />
                    </View>
                    </TouchableOpacity>
                </View>
            </View> */}
        </View>
    )
}

export default BackgroundInfoCard;
