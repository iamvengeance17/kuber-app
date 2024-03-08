import { StyleSheet } from "react-native";
import {color} from '../../utils/constants/color'


const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding:10
    },
    laptopContainer: {
        flexDirection:'row',
        padding: 10,
        borderWidth: 1,
        borderRadius:6,
        borderColor: color.ACCENT_BLUE,
        backgroundColor:color.WHITE,
        elevation:0.8,
        shadowColor:color.OFF_WHITE,
        columnGap:10
    },
    laptopIcon:{
        height:140,
        width:140
    }
   
})

export default styles