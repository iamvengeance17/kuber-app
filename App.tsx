import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  YellowBox,
  LogBox
} from 'react-native';
import Navigation from './src/navigation/Navigation';
import SplashScreen from 'react-native-splash-screen';
import DrsOnLeaveView from './src/screens/DRsOnLeaveScreen/DRsOnLeaveView';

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
