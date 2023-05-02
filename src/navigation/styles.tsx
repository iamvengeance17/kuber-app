import { StyleSheet } from "react-native";
import { color } from "../utils/constants/color";

const styles = StyleSheet.create({
    mainView: {
        flex: 1,
        height: '100%',
        borderBottomWidth: 1,
        borderBottomColor: color.OFF_WHITE
    },
    Img: {
        height: 56,
        width: 56,
        borderWidth: 2,
        borderRadius: 100,
        margin: 10
    },
    viewImg: {
        flexDirection: 'row',
        backgroundColor: color.WHITE,
        height: 100
    },
    TextView: {
        textAlign: 'center',
        marginTop: 20,
        marginLeft: 20
    },
    drawerImg: {
        marginHorizontal: -15
    },
    logOut: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center'
    },
    logOutText: {
        color: color.GREY_COLOR,
        fontSize: 16,
        fontWeight: '400',
        fontFamily: 'Poppins-Regular'
    },
    viewLogOut: {
        justifyContent: 'flex-start',
        flexDirection: 'row',
        marginBottom: 68,
        marginLeft: 16
    },
    ImglogOut: {
        right: 0,
        left: 30,
        bottom: 45
    },
    textname: {
        color: color.GREY_COLOR,
        fontWeight: '600',
        fontSize: 14,
        fontFamily: 'Poppins-Regular'
    },
    textname1: {
        color: color.GREAYSCALE,
        fontFamily: 'Poppins-Regular',
        fontWeight: '400',
        fontSize: 12,
        marginTop: 3
    },
    HistoryIcon: {
        marginVertical: 10,
        marginRight: 15
    },
    headerName: {
        fontFamily: 'Poppins-Regular',
    },
    headerStyles: {
        fontFamily: 'Poppins-Regular',
        color: color.GREY_COLOR
    }
});

export default styles;