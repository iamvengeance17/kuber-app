import React from 'react';
import { ScrollView, View } from 'react-native';
import RNText from '../../component/RNText';
import styles from './styles';
import RNImage from '../../component/RNImage';

const ProfileCard: React.FC<{ empData: any }> = ({ empData }) => {
    return (
        <View style={styles.cardWrapper}>
            {empData?.image_path && (
                <RNImage
                    source={{ uri: empData?.image_path }}
                    style={styles.profileWrapper}
                />
            )}
            <RNText style={styles.title}>
                {empData?.first_name + ' ' + empData?.last_name}
            </RNText>

            <RNText style={styles.subTitle}>
                Emp ID: {empData?.employee_id}
            </RNText>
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
                    {/* <RNText style={styles.placeHolder}>Email :</RNText> */}
                    <RNText style={styles.PlaceValue}>{empData?.email}</RNText>
                </View>
                <View style={styles.placeHolderValueWrapper}>
                    {/* <RNText style={styles.placeHolder}>Mobile Number :</RNText> */}
                    <RNText style={styles.PlaceValue}>
                        {empData?.mobile_no}
                    </RNText>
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
                    paddingVertical:10
                }}
            >
                <View style={styles.placeHolderValueWrapper}>
                    <RNText style={styles.placeHolder}>
                        {' '}
                        Office Timing :{' '}
                    </RNText>
                    <RNText style={styles.PlaceValue}>
                        {empData?.officeTime}
                    </RNText>
                </View>
                <View style={styles.placeHolderValueWrapper}>
                    <RNText style={styles.placeHolder}>
                        Office Location :
                    </RNText>
                    <RNText style={styles.PlaceValue}>
                        {empData?.companyLocationName}
                    </RNText>
                </View>
                <View style={styles.placeHolderValueWrapper}>
                    <RNText style={styles.placeHolder}> Work Station : </RNText>
                    <RNText style={styles.PlaceValue}>
                        {empData?.workStation}
                    </RNText>
                </View>
                <View style={styles.placeHolderValueWrapper}>
                    <RNText style={styles.placeHolder}>
                        Official Birth Date :
                    </RNText>
                    <RNText style={styles.PlaceValue}>
                        {new Date(
                            empData?.official_birth_date
                        ).toLocaleDateString()}
                    </RNText>
                </View>
                <View style={styles.placeHolderValueWrapper}>
                    <RNText style={styles.placeHolder}>
                        Actual Birth Date :
                    </RNText>
                    <RNText style={styles.PlaceValue}>
                        {new Date(empData?.birth_date).toLocaleDateString()}
                    </RNText>
                </View>
            </View>
        </View>
    );
};

export default ProfileCard;
