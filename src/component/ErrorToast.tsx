import { ToastAndroid } from "react-native";


export const showError = (massage:string) => {
    ToastAndroid.showWithGravity(
      massage,
      ToastAndroid.SHORT,
      ToastAndroid.CENTER,
    );
  };