import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  YellowBox,
  LogBox,
  StatusBar
} from 'react-native';
import Navigation from './src/navigation/Navigation';
import SplashScreen from 'react-native-splash-screen';
import EditServiceRequests from './src/screens/EditServiceRequests';
import EditServiceRequestsView from './src/screens/EditServiceRequests/EditServiceRequestsView';
import DRsOnLeaveScreen from './src/screens/DRsOnLeaveScreen';
import { color } from './src/utils/constants/color';

const App = () => {

  LogBox.ignoreAllLogs();
  useEffect(() => {
    SplashScreen.hide();
  }, [])

  return (
    <SafeAreaView
      style={styles.mainView}
    >
      <StatusBar backgroundColor={color.WHITE} barStyle="dark-content"/>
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
