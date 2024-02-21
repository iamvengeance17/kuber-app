import { StyleSheet } from "react-native";
import DrsOnLeaveView from "./DRsOnLeaveView";
import { color } from "../../utils/constants/color";
import { Dropdown } from "react-native-element-dropdown";

const styles = StyleSheet.create({
    scrollContainer:{
        padding:16
    },
    parentContainer:{
        justifyContent:'center',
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
        marginVertical:10
    },
    dropDownContainer:{
        flexDirection:'row',
        justifyContent:'space-around',
        gap:10
    },
    dropdown:{
        borderWidth:1,
        flex:1,
        borderRadius:5,
        padding:5,
        marginBottom:20

    },

     // Service Requests Card style

     serviceRequestsCard: {
        backgroundColor: color.WHITE,
        marginVertical: 6,
        elevation: 4,
        borderRadius: 6,
        paddingVertical: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative'
    },
    flexCenter: {
        alignItems: 'center',
        gap: 10
    },
    serviceRequestsCardLeftContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
        paddingHorizontal: 12,
        maxWidth: '70%',
    },
    srIdWrapper: {
        padding: 10,
        borderRadius: 6,
        backgroundColor: color.LIGHT_BLUE
    },
    srIdText: {
        fontSize: 16,
        fontWeight: '600',
        letterSpacing: 2,
        color: color.WHITE
    },
    priorityWrapper: {
        width:40,height:40,
        padding: 4,
        borderRadius: 6,
        borderWidth: 1,
        elevation: 1,
        backgroundColor: color.WHITE,
        borderColor: color.BLACK + 10,
        alignItems: 'center',
        flex:1,
        justifyContent:'center'
    },
    priorityText: {
        fontSize: 14,
        fontWeight: '500',
        color: color.BLACK
    },
    srTitleWrapper: {
        flex: 1,
        gap:6
    },
    titleText: {
        fontSize: 16,
        fontWeight: '600',
        color: color.BLACK,
        flexWrap: 'wrap'
    },
    departmentText: {
        fontSize: 14,
        fontWeight: '400',
        color: color.BLACK
    },
    srTypeText: {
        fontSize: 12,
        fontWeight: '400',
        color: color.BLACK
    },
    serviceRequestsCardRightContent: {
        flexDirection:'row',
        borderLeftColor: color.BLACK + 20,
        borderLeftWidth: 1,
        alignItems: 'center',
        gap: 6,
        flex: 1,
        paddingHorizontal: 12
    },
    createdByText: {
        fontSize: 12,
        fontWeight: '400',
        color: color.BLACK
    },
    createdAtText: {
        fontSize: 12,
        fontWeight: '400',
        color: color.BLACK,
        textAlign: 'center'
    }
})

export default styles;