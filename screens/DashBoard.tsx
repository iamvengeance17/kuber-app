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
        .catch(() => {
          setFetching(false);
          Alert.alert('Something went wrong');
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
        Alert.alert('Something went wrong');
        setFetching(false);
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
      .catch(() => {
        Alert.alert('Something went wrong');
        setFetching(false);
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
      .catch(() => {
        Alert.alert('Something went wrong');
        setFetching(false);
      });
  }, []);

  const renderItemData = (itemData: any) => {
    return (
      <>
        {itemData && itemData.length !== 0 && (
          <View style={styles.viewText}>
            <View style={styles.viewSeperate}>
              <View style={styles.cakeImgBack1}>
                <Image
                  source={require('../Images/work.png')}
                  style={styles.cakeImage}
                />
              </View>
              <View style={styles.textBack}>
                <Image
                  source={{uri: itemData.item.profile_image}}
                  style={styles.ImgPro}
                />
                <Text style={styles.cakeText}>
                  {itemData.item.first_name} {itemData.item.last_name}
                </Text>
                <Text style={styles.cakeNameText}>
                  {itemData.item.message}, {itemData.item.date}
                </Text>
              </View>
            </View>
          </View>
        )}
      </>
    );
  };

  const renderItemData1 = (itemData: any) => {
    return (
      <>
        {itemData && itemData.length !== 0 && (
          <View style={styles.viewText}>
            <View style={styles.viewSeperate}>
              <View style={styles.cakeImgBack}>
                <Image
                  source={require('../Images/cakelogo.png')}
                  style={styles.cakeImage}
                />
              </View>
              <View style={styles.textBack}>
                <Image
                  source={{uri: itemData.item.profile_image}}
                  style={styles.ImgPro}
                />
                <Text style={styles.cakeText}>
                  {itemData.item.first_name} {itemData.item.last_name}
                </Text>
                <Text style={styles.cakeNameText}>
                  {itemData.item.message}, {itemData.item.date}
                </Text>
              </View>
            </View>
          </View>
        )}
      </>
    );
  };

  const renderBirthMonth = (itemData: any) => {
    return (
      <View style={styles.viewText}>
        <View style={styles.viewSeperate}>
          <View style={styles.cakeImgBack}>
            <Image
              source={require('../Images/cakelogo.png')}
              style={styles.cakeImage}
            />
          </View>
          <View style={styles.textBack}>
            <Image
              source={{uri: itemData.item.profile_image}}
              style={styles.ImgPro}
            />
            <Text style={styles.cakeText}>
              {itemData.item.first_name} {itemData.item.last_name}
            </Text>
            <Text style={styles.cakeNameText}>
              {itemData.item.message}, {itemData.item.date}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  const renderAnniMonth = (itemData: any) => {
    return (
      <View style={styles.viewText}>
        <View style={styles.viewSeperate}>
          <View style={styles.cakeImgBack1}>
            <Image
              source={require('../Images/work.png')}
              style={styles.cakeImage}
            />
          </View>
          <View style={styles.textBack}>
            <Image
              source={{uri: itemData.item.profile_image}}
              style={styles.ImgPro}
            />
            <Text style={styles.cakeText}>
              {itemData.item.first_name} {itemData.item.last_name}
            </Text>
            <Text style={styles.cakeNameText}>
              {itemData.item.message}, {itemData.item.date}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <>
      <SafeAreaView>
        <ScrollView>
          <View>
            <ImageBackground
              source={require('../Images/topBackground.png')}
              style={styles.ImageBackTop}>
              <Text style={styles.textStyle}>Tudipversaries &</Text>
              <Text style={styles.textStyle1}>Birthdays</Text>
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
                keyExtractor={(item: any) => item.id}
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
                keyExtractor={(item: any) => item.id}
              />
            </>
          )}

          <Text style={styles.styleText}>Monthly Anniversaries!</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={renderAnniMonth}
            data={datamonth}
            ref={ref => {
              ListviewRef = ref;
            }}
            keyExtractor={(item: any) => item.id}
          />
          <Text style={styles.styleText}>Monthly Birthdays!</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={renderBirthMonth}
            data={datamonthbirth}
            ref={ref => {
              ListviewRef = ref;
            }}
            keyExtractor={(item: any) => item.id}
          />
        </ScrollView>
      </SafeAreaView>
      <Spinner animating={fetching} />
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
    borderRadius: 20,
    position: 'relative',
    resizeMode: 'contain',
  },
  textStyle: {
    fontWeight: '400',
    fontSize: 25,
    color: '#2F2F2F',
    textAlign: 'center',
    marginTop: 30,
    fontFamily:'poppings'
  },
  textStyle1: {
    fontWeight: '400',
    fontSize: 25,
    color: '#2F2F2F',
    textAlign: 'center',
  },
  cakeText: {
    textAlign: 'center',
    fontSize: 20,
    color: 'black',
  },
  cakeNameText: {
    textAlign: 'center',
    fontSize: 15,
    color: '#9D9D9D',
  },
  cakeImage: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  viewSeperate: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
    left: 10,
    elevation: 10,
    shadowOpacity: 10,
    display: 'flex',
    shadowRadius: 20,
    shadowColor: '#00000040',
    borderWidth:2,
    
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
  textBack: {
    backgroundColor: '#FFFFFF',
    height: 150,
    width: 170,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
  },
  viewText: {
    margin: 20,
  },
  styleText: {
    left: 10,
    fontSize: 20,
    color: '#193C6C',
    fontWeight: 'normal',
    paddingBottom: 20,
    paddingTop: 20,
    fontFamily:'poppings'
  },
  ImgPro: {
    height: 80,
    width: 80,
    borderWidth: 2,
    borderRadius: 100,
    alignSelf: 'center',
    borderColor:'#AF2C1B'
  },
});

export default DashBoard;
