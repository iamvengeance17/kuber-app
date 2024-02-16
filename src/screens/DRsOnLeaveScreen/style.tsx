import { StyleSheet } from "react-native";
import DrsOnLeaveView from "./DRsOnLeaveView";
import { color } from "../../utils/constants/color";
import { Dropdown } from "react-native-element-dropdown";

const styles = StyleSheet.create({
    parentContainer:{
        // backgroundColor:color.WHITE,
        justifyContent:'center'
    },
    headerText:{
        textAlign:'center',
        color:color.BLACK,
        fontWeight:'bold',
        fontSize:18
    },
    searchService:{
        borderWidth: 1,
        paddingHorizontal: 10,
        borderRadius: 5,
        borderColor: color.DARK_BLUE,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        margin: 10
    },
    dropDownContainer:{
        flexDirection:'row',
        justifyContent:'space-around',
        // backgroundColor:'blue'
    },
    dropdown:{
        // backgroundColor:'red'
        borderWidth:1,
        width:'45%',
        borderRadius:5,
        padding:5,
        marginBottom:20

    },
    tableTitleWrapper:{
        width: 200,
    },
    tableTitleText:{
        color: color.WHITE,
        fontSize: 15,
        fontWeight:'900',
        fontFamily: 'Poppins-Regular'

    },
    tableValueTextWrapper:{
        width: 200,
        marginRight:6
    },
    tableValueText:{
        color: color.GREY_COLOR,
        fontSize: 15,
        fontFamily: 'Poppins-Regular'
    }
})

export default styles;