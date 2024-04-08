import React from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import RNText from '../../component/RNText';
import styles from './styles';
import RNImage from '../../component/RNImage';

const DRListCard: React.FC<{ empData: any; handelSetId: any }> = ({
    empData,
    handelSetId
}) => {
    return (
        <View style={styles.cardWrapper}>
            {empData?.id ? (
                <RNText style={styles.cardTitle}>
                    {empData?.first_name}'s DRs{' '}
                </RNText>
            ) : (
                <View style={{ width: '100%' }}>
                    <View
                        style={[
                            styles.titleSkeleton,
                            { padding: 12, width: 160 }
                        ]}
                    />
                </View>
            )}
            <View style={styles.drsListWrapper}>
                {empData?.DRSEmployees?.DRs?.length > 0 
                    ? empData?.DRSEmployees?.DRs.map((data: any) => (
                          <TouchableOpacity
                              key={data?.userId}
                              activeOpacity={0.6}
                              onPress={() => handelSetId(data?.userId)}
                              style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  marginVertical: 6,
                                  gap: 20
                              }}
                          >
                              <RNImage
                                  source={{ uri: data?.imagePath }}
                                  style={styles.manegerProfileWrapper}
                                  resizeMode="contain"
                              />
                              <View style={{ gap: 4 }}>
                                  <RNText style={styles.smallTitle}>
                                      {data?.employeeName}
                                  </RNText>
                                  <RNText style={styles.smallSubTitle}>
                                      {data?.designation}
                                  </RNText>
                              </View>
                          </TouchableOpacity>
                      ))
                    : Array.from({ length: 3 }, (_, index) => index + 1).map(
                          (data) => (
                              <View
                                  key={data}
                                  style={{
                                      flexDirection: 'row',
                                      alignItems: 'center',
                                      marginVertical: 6,
                                      gap: 20
                                  }}
                              >
                                  <View style={styles.manegerProfileWrapper} />
                                  <View style={{ gap: 4 }}>
                                      <>
                                          <View
                                              style={[
                                                  styles.titleSkeleton,
                                                  { padding: 8, width: 120 }
                                              ]}
                                          ></View>
                                          <View
                                              style={[
                                                  styles.titleSkeleton,
                                                  { padding: 6, width: 60 }
                                              ]}
                                          ></View>
                                      </>
                                  </View>
                              </View>
                          )
                      )}
            </View>
        </View>
    );
};

export default DRListCard;
