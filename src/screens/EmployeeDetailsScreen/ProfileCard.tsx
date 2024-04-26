import React from 'react';
import { Linking, ScrollView, View } from 'react-native';
import RNText from '../../component/RNText';
import styles from './styles';
import RNImage from '../../component/RNImage';
import ImageViewer from '../../component/ImageViewer';

const ProfileCard: React.FC<{ empData: any }> = ({ empData }) => {

    return (
        <View style={styles.cardWrapper}>
            {empData?.image_path ? (
                // <RNImage
                //     source={{ uri: empData?.image_path }}
                //     style={styles.profileWrapper}
                // />
                <ImageViewer imageLink={ empData?.image_path } style={styles.profileWrapper}/>
            ) : (
                <View style={[styles.profileWrapper]}></View>
            )}
            {empData?.id ? (
                <RNText style={styles.title}>
                    {empData?.first_name + ' ' + empData?.last_name}
                </RNText>
            ) : (
                <View
                    style={[
                        styles.titleSkeleton,
                        { padding: 14, width: '60%' }
                    ]}
                ></View>
            )}
            {empData?.id ? (
                <RNText style={styles.subTitle}>
                    {empData?.DRSEmployees?.userDetails?.designation}
                </RNText>
            ) : (
                <View
                    style={[
                        styles.titleSkeleton,
                        { padding: 12, width: '40%' }
                    ]}
                ></View>
            )}

            <View
                style={{
                    flexWrap: 'wrap',
                    gap: 20,
                    flexDirection: 'row',
                    width: '100%',
                    justifyContent: 'center'
                }}
            >
                <View style={styles.placeHolderValueWrapper}>
                    {empData?.id ? (
                        <RNText style={styles.PlaceValue} onPress={() => Linking.openURL(`mailto:${empData?.DRSEmployees?.userDetails?.email}`) }>
                            {empData?.DRSEmployees?.userDetails?.email}
                        </RNText>
                    ) : (
                        <View
                            style={[
                                styles.titleSkeleton,
                                { padding: 8, width: 120, marginTop: 8 }
                            ]}
                        ></View>
                    )}
                </View>
                <View style={styles.placeHolderValueWrapper}>
                    {empData?.id ? (
                        <RNText style={styles.PlaceValue} onPress={()=>{Linking.openURL(`tel:${empData?.mobile_no}`);}}>
                            {empData?.mobile_no}
                        </RNText>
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
                    flexWrap: 'wrap',
                    gap: 20,
                    flexDirection: 'row',
                    width: '100%',
                    justifyContent: 'center',
                    borderTopWidth: 1,
                    borderTopColor: '#00000040',
                    paddingVertical: 10
                }}
            >
                <View style={styles.placeHolderValueWrapper}>
                    {empData?.id ? (
                        <>
                            <RNText style={styles.placeHolder}>
                                Employee ID
                            </RNText>
                            <RNText style={styles.PlaceValue}>
                                {empData?.employee_id}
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

                    {empData?.officeTime ? (
                        <>
                            <RNText style={styles.placeHolder}>
                                {' '}
                                Office Timing{' '}
                            </RNText>
                            <RNText style={styles.PlaceValue}>
                                {empData?.officeTime}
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
                    {empData?.id ? (
                        <>
                            <RNText style={styles.placeHolder}>
                                Office Location
                            </RNText>
                            <RNText style={styles.PlaceValue}>
                                {empData?.companyLocationName === null ? '-' : empData?.companyLocationName}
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
                    {empData?.id ? (
                        <>
                            <RNText style={styles.placeHolder}>
                                {' '}
                                Work Station{' '}
                            </RNText>
                            <RNText style={styles.PlaceValue}>
                                {empData?.workStation === null || empData?.workStation == undefined ? '-' : empData.workStation}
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
                    {empData?.official_birth_date ? (
                        <>
                            <RNText style={styles.placeHolder}>
                                Official Birth Date
                            </RNText>
                            <RNText style={styles.PlaceValue}>
                                {new Date(
                                    empData?.official_birth_date === null || empData?.official_birth_date == undefined ? '-' : empData.official_birth_date
                                ).toLocaleDateString()}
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
                    {empData?.birth_date ? (
                        <>
                            <RNText style={styles.placeHolder}>
                                Actual Birth Date
                            </RNText>
                            <RNText style={styles.PlaceValue}>
                                {new Date(
                                    empData?.birth_date === null || empData?.birth_date == undefined ? '-' : empData.birth_date
                                ).toLocaleDateString()}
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
    );
};

export default ProfileCard;
