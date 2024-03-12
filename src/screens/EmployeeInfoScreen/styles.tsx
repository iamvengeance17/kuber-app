import { StyleSheet } from "react-native";
import {color}  from '../../utils/constants/color'


const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding:15,
        rowGap:15
    },
    employeeTxt:{
        fontWeight:'bold',
        color:color.ACCENT_BLUE,
        textAlign: 'center'
    },
    Info:{
        backgroundColor: color.WHITE,
        padding:10,
        borderRadius:5,
        rowGap:20
        
    },
    infoField:{
        borderWidth:1,
        borderColor:color.BLACK,
        padding:10,
        borderRadius:8,
    },
    dropdown: {
        height: 50,
        borderColor: color.ACCENT_BLUE,
        borderWidth: 0.5,
        borderRadius: 8,
        padding: 15,
      },
      icon: {
        marginRight: 5,
      },
      label: {
        position: 'absolute',
        backgroundColor: color.WHITE,
        left: 10,
        top: -10,
        zIndex: 999,
        paddingHorizontal:4,
        fontSize: 14,

      },
      placeholderStyle: {
        fontSize: 16,
      },
      selectedTextStyle: {
        fontSize: 16,
      },
      iconStyle: {
        width: 20,
        height: 20,
      },
      inputSearchStyle: {
        height: 40,
        fontSize: 16,
      }
    


})

export default styles