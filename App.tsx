import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  YellowBox,
  LogBox
} from 'react-native';
import Login from './screens/Login';
import DashBoard from './screens/DashBoard';
import Attendance from './screens/Attendance';
import History from './screens/History';
import PlaceOrder from './screens/PlaceOrder';
import Food from './screens/Food';
import Navigation from './Routes/Navigation';
import SplashScreen from 'react-native-splash-screen';

const App = () => {

  LogBox.ignoreAllLogs();
  useEffect(() => {
    SplashScreen.hide();
  }, [])

  return (
    <SafeAreaView
      style={styles.mainView}
    >
      <Navigation />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1
  }
});

export default App;
