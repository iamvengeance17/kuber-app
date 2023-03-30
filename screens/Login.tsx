import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState} from 'react';
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {StackActions} from '@react-navigation/native';
import {httpPost} from '../utils/http';
import Spinner from '../component/Loader';
import RNKeyboardScrollView from '../component/KeyboardScroolView';
import validate from '../utils/validation';

const Login = (props: any) => {
  const {navigation} = props;
  const [userName, setUserName] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [incorrectPass, setIncorrectPass] = useState<Boolean>(false);
  const [passwordErrorMessage, setPasswordErrorMessage] = useState<String>('');
  const [loader, setLoader] = useState(false);
  const[emailError, setEmailError] = useState<string>("")

  const stayLogin = async () => {
    setLoader(true);
    const usertoken = await AsyncStorage.getItem('AuthToken');
    if (usertoken !== null) {
      setLoader(false);
      navigation.dispatch(StackActions.replace('NavigationDrawer'));
    } else {
      setLoader(false);
    }
  };

  useEffect(() => {
    stayLogin();
  }, []);

  const loggedIn = () => {
    const userNameErrorMessage = validate("Email",userName);
    console.log("Error message===>",userNameErrorMessage);
    
    if (userNameErrorMessage){
      setEmailError(userNameErrorMessage)

    } else if(userName.length < 1 ){
      setEmailError("Please Enter Email")
    }
    else if(password.length < 1){
      setPasswordErrorMessage("Please Enter Password")
    }
    
    else
    {
      setLoader(true);
      const payload = {
        username: userName,
        password: password,
      };
      httpPost('/api/login', payload)
        .then(async (response: any) => {
          setIncorrectPass(false);
          const AuthToken = await JSON.parse(response).data.token;
  
          if (AuthToken) {
            AsyncStorage.setItem('AuthToken', AuthToken)
              .then(() => {
                setLoader(false);
                navigation.dispatch(StackActions.replace('NavigationDrawer'));
              })
              .catch(err => {
                setLoader(false);
              });
          }
        })
        .catch(err => {
          setLoader(false);
          if (err.response.data.message === 'Incorrect username or password') {
            setIncorrectPass(true);
            setPasswordErrorMessage(err.response.data.message);
          } else {
            setIncorrectPass(false);
          }
        });
    }
 
  };

  const getUserName = (text: string) => {
    setEmailError('')
    setPasswordErrorMessage('')
      setUserName(text);
  };

  const getPassWord = (passWord: string) => {
    setEmailError('')
    setPasswordErrorMessage('')
    setPassword(passWord);
  };

  return (
    <>
      <KeyboardAwareScrollView style={styles.mainView}>
        <View style={styles.mainView}>
          <SafeAreaView>
            <Image
              source={require('../Images/KuberFinalLogo.png')}
              style={styles.imageView}
            />
            <View style={styles.otherLogo}>
              <View style={styles.MarginView}>
                <Text style={styles.textHead}>Email</Text>
                <TextInput
                  style={[styles.emailId, emailError.length >0 && {
                    borderColor:'#AF2C1B'
                  }]}
                  returnKeyType="done"
                  keyboardType="email-address"
                  onChangeText={(text: string) => getUserName(text)}
                />{ emailError &&
                    <Text style={styles.textPass} >{emailError}</Text>
                }
                
              </View>
              <View style={styles.MarginView}>
                <Text style={styles.textHead}>Password</Text>
                <TextInput
                  style={[styles.passWord, passwordErrorMessage.length > 0 && {
                    borderColor:'#AF2C1B'
                  }]}
                  onChangeText={(passWord: string) => getPassWord(passWord)}
                  autoCapitalize="none"
                  autoCorrect={false}
                  secureTextEntry={true}
                  returnKeyType="go"
                  placeholderTextColor={'black'}
                />
                <View>
                  <View>
                    {passwordErrorMessage && (
                      <Text style={styles.textPass}>
                        {passwordErrorMessage}
                      </Text>
                    )}
                  </View>
                </View>
              </View>
              <View style={styles.logButton}>
                <TouchableOpacity
                  style={styles.Button}
                  onPress={() => loggedIn()}>
                  <Text style={styles.textButton}>Login</Text>
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>
        </View>
      </KeyboardAwareScrollView>
      <Spinner animating={loader} />
    </>
  );
};

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: '#ececec',
    height: '100%',
    width: '100%',
    padding: 10,
  },
  imageView: {
    height: 100,
    width: 230,
    alignSelf: 'center',
    top: 100,
    borderRadius: 5,
  },
  emailId: {
    padding: 5,
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: '#ffffff',
    borderColor: '#193C6D',
    color: 'black',
  },
  passWord: {
    borderWidth: 1,
    padding: 5,
    borderRadius: 5,
    backgroundColor: '#ffffff',
    borderColor: '#193C6D',
    color: 'black',
  },
  forgotText: {
    color: '#C11828',
    margin: 2,
    alignSelf: 'flex-end',
  },
  Button: {
    borderWidth: 1,
    padding: 10,
    width: '100%',
    backgroundColor: '#193C6D',
    borderRadius: 5,
    borderColor: '#193C6D',
  },
  textButton: {
    textAlign: 'center',
    color: '#ffffff',
  },
  MarginView: {
    margin: 12,
  },
  logButton: {
    margin: 15,
    marginBottom: 153,
  },
  textHead: {
    marginBottom: 8,
    color: '#2F2F2F',
    fontFamily:'Poppins',
    fontWeight:'400',
    fontSize:14
  },
  otherLogo: {
    paddingTop: 200,
  },
  textPass: {
    color: '#9D9D9D',
    paddingVertical:5,
    fontStyle:'italic'
  },
});

export default Login;
