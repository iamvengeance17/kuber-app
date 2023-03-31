import React, {useEffect, useState} from 'react';
import {
  Alert,
  FlatList,
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {httpGet} from '../utils/http';
import moment from 'moment';
import Spinner from '../component/Loader';
import CardView from 'react-native-cardview';
import ErrorHandlerPopup from '../component/ErrorHandlerPopup';

const DashBoard = () => {
  const [data, setData] = useState<any>();
  const [data1, setData1] = useState<any>();
  const [datamonth, setDatamonth] = useState();
  const [datamonthbirth, setDatamonthbirth] = useState();
  const [fetching, setFetching] = useState(false);
  const [datefrom, setDatefrom] = useState(new Date());
  const [dateto, setDateto] = useState(new Date());
  const [datefrom1, setDatefrom1] = useState(new Date());
  const [dateto1, setDateto1] = useState(new Date());
  const [startmonthdata, setStartonthdata] = useState(new Date());
  const [lastmonthdata, setLastmonthdata] = useState(new Date());
  const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
  const [errorHandlerVisibility, setErrorHandlerVisibility] =
    useState<boolean>(false);

  let ListviewRef;

  useEffect(() => {
    setFetching(true);
    var todayDate = moment(datefrom).format('YYYY-MM-DD');
    var todayDateTo = moment(dateto).format('YYYY-MM-DD');
    httpGet(
      `/api/birthday_anniversary?fetch_type=anniversary&from_date=${todayDate}&to_date=${todayDateTo}&orderby=name&is_active=1&happy=0`,
    )
      .then((response: any) => {
        setFetching(false);
        var anniversary = JSON.parse(response);
        setData(anniversary);
      })
      .catch(err => {
        setFetching(false);
        if (
          err?.response?.data?.message !== undefined &&
          err?.response?.data?.message !== null &&
          err?.response?.data?.message !== ''
        ) {
          errorHandlerClicked(true, err?.response?.data?.message);
        } else {
          errorHandlerClicked(
            true,
            'Something went wrong. Please try again later.',
          );
        }
      });
  }, []);

  useEffect(() => {
    setFetching(true);
    var todayDate = moment(datefrom).format('YYYY-MM-DD');
    var todayDateTo = moment(dateto).format('YYYY-MM-DD');

    httpGet(
      `/api/birthday_anniversary?fetch_type=birthday&from_date=${todayDate}&to_date=${todayDateTo}&orderby=name&is_active=1&happy=1`,
    )
      .then((response: any) => {
        var birthday = JSON.parse(response);
        setData1(birthday);
        setFetching(false);
      })
      .catch(err => {
        setFetching(false);
        if (
          err?.response?.data?.message !== undefined &&
          err?.response?.data?.message !== null &&
          err?.response?.data?.message !== ''
        ) {
          errorHandlerClicked(true, err?.response?.data?.message);
        } else {
          errorHandlerClicked(
            true,
            'Something went wrong. Please try again later.',
          );
        }
      });
  }, []);

  useEffect(() => {
    setFetching(true);
    httpGet(
      `/api/birthday_anniversary?fetch_type=anniversary&from_date=${moment(
        startmonthdata,
      ).format('YYYY-MM-01')}&to_date=${moment(lastmonthdata).format(
        'YYYY-MM-' + moment().daysInMonth(),
      )}&orderby=name&is_active=1&happy=0`,
    )
      .then((response: any) => {
        setDatamonth(JSON.parse(response)?.data);
        setFetching(false);
      })
      .catch(err => {
        setFetching(false);
        if (
          err?.response?.data?.message !== undefined &&
          err?.response?.data?.message !== null &&
          err?.response?.data?.message !== ''
        ) {
          errorHandlerClicked(true, err?.response?.data?.message);
        } else {
          errorHandlerClicked(
            true,
            'Something went wrong. Please try again later.',
          );
        }
      });
  }, []);

  useEffect(() => {
    setFetching(true);
    httpGet(
      `/api/birthday_anniversary?fetch_type=birthday&from_date=${moment(
        startmonthdata,
      ).format('YYYY-MM-01')}&to_date=${moment(lastmonthdata).format(
        'YYYY-MM-' + moment().daysInMonth(),
      )}&orderby=name&is_active=1&happy=0`,
    )
      .then((response: any) => {
        setDatamonthbirth(JSON.parse(response)?.data);
        setFetching(false);
      })
      .catch(err => {
        setFetching(false);
        if (
          err?.response?.data?.message !== undefined &&
          err?.response?.data?.message !== null &&
          err?.response?.data?.message !== ''
        ) {
          errorHandlerClicked(true, err?.response?.data?.message);
        } else {
          errorHandlerClicked(
            true,
            'Something went wrong. Please try again later.',
          );
        }
      });
  }, []);

  const errorHandlerClicked = (
    errorHandlerVisibility: boolean,
    errorHandlerMessage: string,
  ) => {
    setErrorHandlerVisibility(errorHandlerVisibility);
    setErrorHandlerMessage(errorHandlerMessage);
  };

  const renderItemData = (itemData: any) => {
    return (
      <>
        {itemData && itemData?.length !== 0 && (
          <View style={styles.viewText}>
            <CardView
              style={styles.cardView}
              cardElevation={4}
              cardMaxElevation={2}
              cornerRadius={4}>
              <View style={{flexDirection: 'row'}}>
                <Image
                  source={require('../Images/work.png')}
                  style={{marginLeft: 6, marginTop: 6}}
                />
                <Image
                  source={{uri: itemData?.item?.profile_image}}
                  style={styles.ImgPro}
                />
                <View style={styles.cardTopRightView}>
                  <Text style={styles.cardTopRightText}>
                    {itemData?.item?.date?.split(' ')?.[0]?.match(/\d/g)}
                  </Text>
                  <Text style={styles.cardTopRightText}>
                    {itemData?.item?.date?.split(' ')?.[1]}
                  </Text>
                </View>
              </View>
              <View style={{justifyContent: 'center', alignItems: 'center'}}>
                <Text numberOfLines={1} style={styles.cakeText}>
                  {itemData?.item?.first_name} {itemData?.item?.last_name}
                </Text>
                <Text numberOfLines={1} style={styles.cakeNameText}>
                  {itemData?.item?.message}!
                </Text>
              </View>
            </CardView>
          </View>
        )}
      </>
    );
  };

  const renderItemData1 = (itemData: any) => {
    return (
      <>
        {itemData && itemData?.length !== 0 && (
          <View style={styles.viewText}>
            <CardView
              style={styles.cardView}
              cardElevation={4}
              cardMaxElevation={2}
              cornerRadius={4}>
              <View style={{flexDirection: 'row'}}>
                <Image
                  source={require('../Images/cakelogo.png')}
                  style={{marginLeft: 6, marginTop: 6}}
                />
                <Image
                  source={{uri: itemData?.item?.profile_image}}
                  style={styles.ImgPro}
                />
                <View style={styles.cardTopRightViewBirthday}>
                  <Text style={styles.cardTopRightText}>
                    {itemData?.item?.date?.split(' ')?.[0]?.match(/\d/g)}
                  </Text>
                  <Text style={styles.cardTopRightText}>
                    {itemData?.item?.date?.split(' ')?.[1]}
                  </Text>
                </View>
              </View>
              <View style={{justifyContent: 'center', alignItems: 'center'}}>
                <Text numberOfLines={1} style={styles.cakeText}>
                  {itemData?.item?.first_name} {itemData?.item?.last_name}
                </Text>
                <Text numberOfLines={1} style={styles.cakeNameText}>
                  {itemData?.item?.message}!
                </Text>
              </View>
            </CardView>
          </View>
        )}
      </>
    );
  };

  const renderBirthMonth = (itemData: any) => {
    return (
      <View style={styles.viewText}>
        <CardView
          style={styles.cardView}
          cardElevation={4}
          cardMaxElevation={2}
          cornerRadius={4}>
          <View style={{flexDirection: 'row'}}>
            <Image
              source={require('../Images/cakelogo.png')}
              style={{marginLeft: 6, marginTop: 6}}
            />
            <Image
              source={{uri: itemData?.item?.profile_image}}
              style={styles.ImgPro}
            />
            <View style={styles.cardTopRightViewBirthday}>
              <Text style={styles.cardTopRightText}>
                {itemData?.item?.date?.split(' ')?.[0]?.match(/\d/g)}
              </Text>
              <Text style={styles.cardTopRightText}>
                {itemData?.item?.date?.split(' ')?.[1]}
              </Text>
            </View>
          </View>
          <View style={{justifyContent: 'center', alignItems: 'center'}}>
            <Text numberOfLines={1} style={styles.cakeText}>
              {itemData?.item?.first_name} {itemData?.item?.last_name}
            </Text>
            <Text numberOfLines={1} style={styles.cakeNameText}>
              {itemData?.item?.message}!
            </Text>
          </View>
        </CardView>
      </View>
    );
  };

  const renderAnniMonth = (itemData: any) => {
    return (
      <View style={styles.viewText}>
        <CardView
          style={styles.cardView}
          cardElevation={4}
          cardMaxElevation={2}
          cornerRadius={4}>
          <View style={{flexDirection: 'row'}}>
            <Image
              source={require('../Images/work.png')}
              style={{marginLeft: 6, marginTop: 6}}
            />
            <Image
              source={{uri: itemData?.item?.profile_image}}
              style={styles.ImgPro}
            />
            <View style={styles.cardTopRightView}>
              <Text style={styles.cardTopRightText}>
                {itemData?.item?.date?.split(' ')?.[0]?.match(/\d/g)}
              </Text>
              <Text style={styles.cardTopRightText}>
                {itemData?.item?.date?.split(' ')?.[1]}
              </Text>
            </View>
          </View>
          <View style={{justifyContent: 'center', alignItems: 'center'}}>
            <Text numberOfLines={1} style={styles.cakeText}>
              {itemData?.item?.first_name} {itemData?.item?.last_name}
            </Text>
            <Text numberOfLines={1} style={styles.cakeNameText}>
              {itemData?.item?.message}!
            </Text>
          </View>
        </CardView>
      </View>
    );
  };

  return (
    <>
      <SafeAreaView>
        <ScrollView>
          <View style={{paddingHorizontal: 16, marginBottom: 41}}>
            <ImageBackground
              resizeMode="stretch"
              source={require('../Images/topSecondBackground.png')}
              style={styles.ImageBackTop}>
              <ImageBackground
                resizeMode="stretch"
                source={require('../Images/topBackground.png')}
                style={styles.SecondImageBackTop}>
                <View>
                  <Text style={styles.textStyle}>Tudipversaries &</Text>
                  <Text style={styles.textStyle}>Birthday’s</Text>
                </View>
              </ImageBackground>
            </ImageBackground>
          </View>

          {data && data.data?.length !== 0 && (
            <>
              <Text style={styles.styleText}>Happy Tudipversary!</Text>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={renderItemData}
                data={data.data}
                ref={ref => {
                  ListviewRef = ref;
                }}
                keyExtractor={(item: any) => item?.id}
              />
            </>
          )}

          {data1 && data1.data?.length !== 0 && (
            <>
              <Text style={styles.styleText}>Happy Birthday Tudipians!</Text>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={renderItemData1}
                data={data1.data}
                ref={ref => {
                  ListviewRef = ref;
                }}
                keyExtractor={(item: any) => item?.id}
              />
            </>
          )}

          {datamonth?.length > 0 && (
            <>
              <Text style={styles.styleText}>Monthly Tudipversary!</Text>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={renderAnniMonth}
                data={datamonth}
                ref={ref => {
                  ListviewRef = ref;
                }}
                keyExtractor={(item: any) => item?.id}
              />
            </>
          )}
          {datamonthbirth?.length > 0 && (
            <>
              <Text style={styles.styleText}>Monthly Birthday Tudipians!</Text>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={renderBirthMonth}
                data={datamonthbirth}
                ref={ref => {
                  ListviewRef = ref;
                }}
                keyExtractor={(item: any) => item?.id}
              />
            </>
          )}
        </ScrollView>
      </SafeAreaView>
      <Spinner animating={fetching} />
      <ErrorHandlerPopup
        visible={errorHandlerVisibility}
        errorHandlerMessage={errorHandlerMessage}
        errorHandlerClicked={errorHandlerClicked}
      />
    </>
  );
};

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },
  ImageBackTop: {
    height: 120,
    width: '100%',
    borderRadius: 8,
    marginTop: 12,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  SecondImageBackTop: {
    height: 120,
    width: '100%',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  textStyle: {
    fontWeight: '700',
    fontSize: 19,
    color: '#2F2F2F',
    textAlign: 'center',
    fontFamily: 'poppings',
  },
  textStyle1: {
    fontWeight: '400',
    fontSize: 25,
    color: '#2F2F2F',
    textAlign: 'center',
  },
  cardView: {
    alignSelf: 'center',
    backgroundColor: '#fff',
    justifyContent: 'center',
    paddingBottom: 11,
  },
  cakeText: {
    fontSize: 12,
    color: '#2F2F2F',
    fontWeight: '600',
    fontFamily: 'poppings',
    marginTop: 2,
    textAlign: 'center',
    width: 100,
  },
  cakeNameText: {
    textAlign: 'center',
    fontSize: 10,
    color: '#2F2F2F',
    fontWeight: '400',
    fontFamily: 'poppings',
    marginTop: 2,
    width: 100,
  },
  cakeImage: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  cardTopRightView: {
    width: 36,
    height: 36,
    backgroundColor: '#7EB4FF',
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTopRightText: {
    fontWeight: '600',
    fontSize: 10,
    fontFamily: 'poppings',
    color: '#fff',
  },
  cakeImgBack: {
    backgroundColor: '#FFDFAC',
    height: 150,
    width: 50,
  },
  cakeImgBack1: {
    backgroundColor: '#BFDAFF',
    height: 150,
    width: 50,
  },
  viewText: {
    marginLeft: 12,
    marginBottom: 41,
  },
  styleText: {
    left: 10,
    fontSize: 18,
    color: '#193C6C',
    fontWeight: '500',
    // marginTop: 41,
    marginBottom: 18,
    fontFamily: 'poppings',
  },
  ImgPro: {
    height: 48,
    width: 48,
    borderWidth: 1,
    borderRadius: 100,
    alignSelf: 'center',
    borderColor: '#AF2C1B',
    marginLeft: 25,
    marginRight: 15,
    marginTop: 16,
  },
  cardTopRightViewBirthday: {
    width: 36,
    height: 36,
    backgroundColor: '#FFBD53',
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default DashBoard;
