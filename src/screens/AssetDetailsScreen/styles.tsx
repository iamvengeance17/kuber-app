import { StyleSheet } from "react-native";
import {color} from '../../utils/constants/color'


const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20
    },
    laptopContainer: {
        marginBottom: 20,
        padding: 10,
        borderWidth: 1,
        borderRadius:6,
        borderColor: color.ACCENT_BLUE,
        backgroundColor:color.WHITE,
        rowGap:10,
        elevation:0.8,
        shadowColor:color.OFF_WHITE,
        fontStyle:16
    },
   
})

export default styles