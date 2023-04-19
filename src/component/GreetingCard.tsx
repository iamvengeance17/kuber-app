import React from 'react';
import { Image, Text, View } from 'react-native';
import CardView from 'react-native-cardview';
import RNImage from './RNImage';
import RNText from './RNText';
import styles from './Styles';

export type Props = {
    item: any;
    index: number;
    birthdayColorFinder?: any;
    isBirthdayCard: boolean;
    anniversaryColorFinder?: any;
};

const GreetingCard = (props: Props) => {
    const {
        item,
        index,
        birthdayColorFinder,
        isBirthdayCard,
        anniversaryColorFinder
    } = props;

    return (
        <View style={styles.viewText}>
            <CardView
                style={styles.cardView}
                cardElevation={4}
                cardMaxElevation={2}
                cornerRadius={4}
            >
                <View style={{ flexDirection: 'row' }}>
                    {isBirthdayCard ? (
                        <RNImage
                            source={require('../assets/Images/cakelogo.png')}
                            style={[
                                { marginLeft: 6, marginTop: 6 },
                                {
                                    tintColor: birthdayColorFinder(index)
                                }
                            ]}
                        />
                    ) : (
                        <RNImage
                            source={require('../assets/Images/work.png')}
                            style={[
                                { marginLeft: 6, marginTop: 6 },
                                { tintColor: anniversaryColorFinder(index) }
                            ]}
                        />
                    )}
                    <RNImage
                        source={{ uri: item?.profile_image }}
                        style={styles.ImgPro}
                    />
                    <View
                        style={
                            isBirthdayCard
                                ? [
                                      styles.cardTopRightViewBirthday,
                                      {
                                          backgroundColor:
                                              birthdayColorFinder(index)
                                      }
                                  ]
                                : [
                                      styles.cardTopRightView,
                                      {
                                          backgroundColor:
                                          anniversaryColorFinder(index)
                                      }
                                  ]
                        }
                    >
                        <RNText style={styles.cardTopRightText}>
                            {item?.date?.split(' ')?.[0]?.match(/\d/g)}
                        </RNText>
                        <RNText style={styles.cardTopRightText}>
                            {item?.date?.split(' ')?.[1]}
                        </RNText>
                    </View>
                </View>
                <View
                    style={{
                        justifyContent: 'center',
                        alignItems: 'center'
                    }}
                >
                    <RNText numberOfLines={1} style={styles.cakeText}>
                        {item?.first_name} {item?.last_name}
                    </RNText>
                    <RNText numberOfLines={1} style={styles.cakeNameText}>
                        {item?.message}!
                    </RNText>
                </View>
            </CardView>
        </View>
    );
};

export default GreetingCard;
