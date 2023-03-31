import React, {useEffect, useState} from 'react';
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {RadioButtonProps, RadioGroup} from 'react-native-radio-buttons-group';
import DatePicker from 'react-native-date-picker';
import {httpPost} from '../utils/http';
import Spinner from '../component/Loader';
import ErrorHandlerPopup from '../component/ErrorHandlerPopup';


// import Geolocation from 'react-native-geolocation-service';
import GetLocation from 'react-native-get-location';
import moment from 'moment';

type Props = {
  navigation: any;
  route: any;
};
const PlaceOrder = (props: Props) => {
  const {navigation} = props;
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [food, setFood] = useState();
  const [loader, setLoader] = useState(false);
  const [datetoday, setDatetoday] = useState<Date>(new Date());
  const [location, setLocation] = useState<any>();
  const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>("")
  const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false)
  const [isblurQRcode, setIsblurQRcode] = useState<boolean>(false)

  let locationData: any = {};

  const [radiobutton, setRadioButton] = useState<RadioButtonProps[]>([
    {
      id: '1',
      label: 'Dinner',
      value: 'Dinner',
      color: '#58B99D',
      labelStyle: {color: '#000'},
      selected: true,
    },
  ]);

  const errorHandlerClicked = (errorHandlerVisibility: boolean, errorHandlerMessage: string) => {
    setErrorHandlerVisibility(errorHandlerVisibility)
    setErrorHandlerMessage(errorHandlerMessage)
  }

  useEffect(() => {
    setLoader(true);
    GoToOrder();
  }, []);

  const GoToOrder = () => {
    GetLocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 60000,
    })
      .then(location => {
        console.log(location);
        const payload = {
          order_type: '2',
          order_date: `${moment(datetoday).format('YYYY-MM-DD')}`,
          latitude: `${location?.latitude}`,
          longitude: `${location?.longitude}`,
        };
        httpPost('/api/generate_food_qr..', payload)
          .then(async (response: any) => {
            setFood(JSON.parse(response)?.data?.file_name);

            setLoader(false);
          })
          .catch(err => {
            if (err?.response?.data?.message !== undefined && err?.response?.data?.message !== null && err?.response?.data?.message !== '') {
              errorHandlerClicked(true, err?.response?.data?.message)
            } else {
              errorHandlerClicked(true, 'Something went wrong. Please try again later.')
            }
            setIsblurQRcode(true)
          });
        return location;
      })
      .catch(error => {
        errorHandlerClicked(true, 'Please confirm your have enabled your device location.')
        setIsblurQRcode(true)
      });
  };

  return (
    <>
      <SafeAreaView style={styles.mainView}>
        <Text style={styles.textOrderHead}>Dinner Order</Text>
        <Text style={styles.textOrder}>
          Please scan this code to place dinner order
        </Text>

        <View style={styles.Img}>
          {
            !isblurQRcode && 
            <Spinner animating={loader} />}
          <Image source={ isblurQRcode ? require('../Images/blurQRcode.png'): {uri: food}} style={styles.ImgView} />
        </View>
        <ErrorHandlerPopup
      visible={errorHandlerVisibility}
      errorHandlerMessage={errorHandlerMessage}
      errorHandlerClicked={errorHandlerClicked}
      />
      </SafeAreaView>

    </>
  );
};

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },
  containerView: {
    flexDirection: 'row',
    margin: 16,
  },
  textOrder: {
    marginLeft: 16,
    marginRight:16,
    fontSize: 14,
    color: '#2F2F2F',
    fontWeight: '400',
    fontFamily: 'Poppins',
  },
  Img: {
    borderWidth: 2,
    borderColor: '#193C6D',
    // margin: 16,
    width: 355,
    height: 355,
    alignSelf: 'center',
    borderRadius: 4,
    backgroundColor:'white',
    marginTop:10,
    justifyContent:'center',
    alignItems:'center'
    
  },
  ImgView: {
    alignSelf: 'center',
    height: 255,
    width: 255,
    // margin: 24,
  },
  TextImg1: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },
  inputText: {
    borderWidth: 1,
    borderColor: '#58B99D',
    width: 120,
    height: 40,
    borderRadius: 5,
    backgroundColor: '#ffffff',
    marginTop: 20,
    marginLeft: 16,
  },
  calenderView: {
    padding: 10,
    height: 40,
    width: 50,
    marginLeft: 5,
  },
  CalenderText: {
    marginLeft: 16,
    fontSize: 16,
    color: '#2F2F2F',
  },
  textOrderHead: {
    margin: 16,
    color: '#2F2F2F',
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: 'Poppins',
  }
});

export default PlaceOrder;
