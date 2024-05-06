import React from 'react';
import { Linking, ScrollView, View } from 'react-native';
import RNText from '../../component/RNText';
import styles from './styles';
import ImageViewer from '../../component/ImageViewer';
import FontAwesome from "react-native-vector-icons/FontAwesome"
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons"
import { color } from '../../utils/constants/color';

const DRsDetailsCard: React.FC<{ DRsData: any }> = ({ DRsData }) => {

    return (
        <View style={styles.cardWrapper}>
            {DRsData?.image_path ? (
                <ImageViewer imageLink={DRsData?.image_path} style={styles.profileWrapper} />
            ) : (
                <View style={[styles.profileWrapper]}></View>
            )}
            <View
                style={{
                    flexWrap: 'wrap',
                    gap: 5,
                    width: '100%',
                    alignContent: 'center',
                    alignItems: 'center'
                }}
            >
                {DRsData?.id ? (
                    <RNText style={styles.title}>
                        {DRsData?.first_name + ' ' + DRsData?.last_name}
                    </RNText>
                ) : (
                    <View
                        style={[
                            styles.titleSkeleton,
                            { padding: 14, width: '60%' }
                        ]}
                    ></View>
                )}
                {DRsData?.id ? (
                    <RNText style={styles.subTitle}>
                        {DRsData?.DRSEmployees?.userDetails?.designation}
                    </RNText>
                ) : (
                    <View
                        style={[
                            styles.titleSkeleton,
                            { padding: 12, width: '40%' }
                        ]}
                    ></View>
                )}
            </View>
            <View
                style={{
                    flexWrap: 'wrap',
                    gap: 5,
                    width: '100%',
                    borderTopWidth: 1,
                    borderColor: '#00000040',
                    paddingTop: 10,
                    paddingLeft: 22
                }}
            >
                <View >
                    {DRsData?.id ? (
                        <View style={styles.contactContainer}>
                            <MaterialCommunityIcons
                                name="email"
                                size={16}
                                color={color.BLACK}
                            />
                            <RNText style={styles.PlaceValueContact} onPress={() => Linking.openURL(`mailto:${DRsData?.DRSEmployees?.userDetails?.email}`)}>
                                {DRsData?.DRSEmployees?.userDetails?.email}
                            </RNText>
                        </View>
                    ) : (
                        <View
                            style={[
                                styles.titleSkeleton,
                                { padding: 8, width: 120, marginTop: 8 }
                            ]}
                        ></View>
                    )}
                </View>
                <View >
                    {DRsData?.id ? (
                        <View style={styles.contactContainer}>
                            <FontAwesome
                                name="phone"
                                size={16}
                                color={color.BLACK}
                            />
                            <RNText style={styles.PlaceValueContact} onPress={() => { Linking.openURL(`tel:${DRsData?.mobile_no}`); }}>
                                {DRsData?.mobile_no}
                            </RNText>
                        </View>
                    ) : (
                        <View
                            style={[
                                styles.titleSkeleton,
                                { padding: 8, width: 120, marginTop: 8 }
                            ]}
                        ></View>
                    )}
                </View>
            </View>
            <View
                style={{
                    gap: 20,
                    width: '100%',
                    justifyContent: 'center',
                    borderTopWidth: 1,
                    borderTopColor: '#00000040',
                    paddingVertical: 10
                }}
            >
                <View style={{ flexDirection: 'row' }}>
                    <View style={styles.placeHolderValueWrapper}>
                        {DRsData?.id ? (
                            <>
                                <RNText style={styles.placeHolder}>
                                    {' '} Employee ID {' '}
                                </RNText>
                                <RNText style={styles.PlaceValue}>
                                    {DRsData?.employee_id}
                                </RNText>
                            </>
                        ) : (
                            <View
                                style={[
                                    styles.titleSkeleton,
                                    { padding: 12, width: '40%' }
                                ]}
                            ></View>
                        )}
                    </View>
                    <View style={styles.placeHolderValueWrapper}>
                        {DRsData?.id ? (
                            <>
                                <RNText style={styles.placeHolder}>
                                    {' '}
                                    Work Station{' '}
                                </RNText>
                                <RNText style={styles.PlaceValue}>
                                    {DRsData?.workStation === null || DRsData?.workStation == undefined ? '-' : DRsData.workStation}
                                </RNText>
                            </>
                        ) : (
                            <>
                                <View
                                    style={[
                                        styles.titleSkeleton,
                                        { padding: 6, width: 100, marginTop: 4 }
                                    ]}
                                ></View>
                                <View
                                    style={[
                                        styles.titleSkeleton,
                                        { padding: 8, width: 80, marginTop: 4 }
                                    ]}
                                ></View>
                            </>
                        )}
                    </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <View style={styles.placeHolderValueWrapper}>
                        {DRsData?.id ? (
                            <>
                                <RNText style={styles.placeHolder}>
                                    {' '} Upcoming Leave {' '}
                                </RNText>
                                <RNText style={styles.PlaceValue}>
                                    {DRsData?.upcomingPlannedLeave === null ? 'NA' : DRsData?.upcomingPlannedLeave}
                                </RNText>
                            </>
                        ) : (
                            <>
                                <View
                                    style={[
                                        styles.titleSkeleton,
                                        { padding: 6, width: 100, marginTop: 4 }
                                    ]}
                                ></View>
                                <View
                                    style={[
                                        styles.titleSkeleton,
                                        { padding: 8, width: 80, marginTop: 4 }
                                    ]}
                                ></View>
                            </>
                        )}
                    </View>
                    <View style={styles.placeHolderValueWrapper}>
                        {DRsData?.id ? (
                            <>
                                <RNText style={styles.placeHolder}>
                                    {' '} Current Project {' '}
                                </RNText>
                                <RNText style={styles.PlaceValue}>
                                    {DRsData?.projectName === null ? '-' : DRsData?.projectName}
                                </RNText>
                            </>
                        ) : (
                            <>
                                <View
                                    style={[
                                        styles.titleSkeleton,
                                        { padding: 6, width: 100, marginTop: 4 }
                                    ]}
                                ></View>
                                <View
                                    style={[
                                        styles.titleSkeleton,
                                        { padding: 8, width: 80, marginTop: 4 }
                                    ]}
                                ></View>
                            </>
                        )}
                    </View>
                </View>
            </View>
        </View>
    );
};

export default DRsDetailsCard;
