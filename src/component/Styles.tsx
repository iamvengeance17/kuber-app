import { StyleSheet } from "react-native";
import { color } from '../utils/constants/color'

const styles = StyleSheet.create({
    mainView: {
        flex: 1,
        backgroundColor: color.OFF_WHITE
    },
    ImageBackTop: {
        height: 120,
        width: '100%',
        borderRadius: 8,
        marginTop: 12,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center'
    },
    SecondImageBackTop: {
        height: 120,
        width: '100%',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center'
    },
    textStyle: {
        fontWeight: '700',
        fontSize: 19,
        color: color.GREY_COLOR,
        textAlign: 'center',
        fontFamily: 'Poppins-Regular'
    },
    textStyle1: {
        fontWeight: '400',
        fontSize: 25,
        color: color.GREY_COLOR,
        textAlign: 'center'
    },
    cardView: {
        alignSelf: 'center',
        backgroundColor: color.WHITE,
        justifyContent: 'center',
        paddingBottom: 11
    },
    greetingCardContainer: {
        flexDirection: 'row'
    },
    cakeText: {
        fontSize: 12,
        color: color.GREY_COLOR,
        fontWeight: '600',
        fontFamily: 'Poppins-Regular',
        marginTop: 2,
        textAlign: 'center',
        width: 100
    },
    cakeNameText: {
        textAlign: 'center',
        fontSize: 10,
        color: color.GREY_COLOR,
        fontWeight: '400',
        fontFamily: 'Poppins-Regular',
        marginTop: 2,
        width: 100
    },
    cakeImage: {
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 15
    },
    cardTopRightView: {
        width: 36,
        height: 36,
        backgroundColor: color.LIGHT_BLUE,
        borderTopRightRadius: 4,
        borderBottomRightRadius: 8,
        justifyContent: 'center',
        alignItems: 'center'
    },
    cardTopRightText: {
        fontWeight: '600',
        fontSize: 10,
        fontFamily: 'Poppins-Regular',
        color: color.WHITE
    },
    firstNameAndMessageView: {
        justifyContent: 'center',
        alignItems: 'center'
    },
    viewText: {
        marginLeft: 12,
        marginBottom: 41,
        marginRight: 6
    },
    styleText: {
        left: 10,
        fontSize: 18,
        color: color.ACCENT_BLUE,
        fontWeight: '500',
        marginBottom: 18,
        fontFamily: 'Poppins-Regular'
    },
    ImgPro: {
        height: 48,
        width: 48,
        borderWidth: 1,
        borderRadius: 100,
        alignSelf: 'center',
        borderColor: color.DARK_RED,
        marginLeft: 25,
        marginRight: 15,
        marginTop: 16
    },
    cardTopRightViewBirthday: {
        width: 36,
        height: 36,
        backgroundColor: color.LIGHT_YELLO,
        borderTopRightRadius: 4,
        borderBottomRightRadius: 8,
        justifyContent: 'center',
        alignItems: 'center'
    },
    Errorstyle: {
        backgroundColor: 'rgba(0,0,0,0)',
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'flex-end',
        paddingBottom: 25
    },
    ErrorCardView: {
        alignSelf: 'center',
        backgroundColor: color.WHITE,
        width: '90%',
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 9,
        paddingBottom: 12,
        paddingHorizontal: 9
    },
    GrettingCardImage: {
        marginLeft: 6,
        marginTop: 6
    },
    activityIndicatorContainer: {
        height: '100%',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute'
    },
    spinnerStyle: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        opacity: 0.8,
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0)'
    },
    spinnerStyle1: {
        alignItems: 'center',
        justifyContent: 'center',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
    },
    LogOutPopup: {
        backgroundColor: "rgba(0,0,0,0)",
        flex: 1,
        flexDirection: "column",
        justifyContent: "center",
    },
    LogOutPopUpCardView: {
        alignSelf: "center",
        backgroundColor: color.WHITE,
        width: "90%",
        justifyContent: "center",
        alignItems: "center",
        paddingTop: 9,
        paddingBottom: 12,
        paddingHorizontal: 9,
    },
    LogOutTextPopup: {
        marginTop: 9,
        color: color.GREY_COLOR,
        fontWeight: "400",
        fontSize: 14,
        fontFamily: "Poppins-Regular",
    },
    LogOutPopUpButtonView: {
        flexDirection: "row",
        marginTop: 15
    },
    NoTextView: {
        flex: 1,
        backgroundColor: color.WHITE,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 10,
        borderRadius: 4,
        paddingVertical: 7,
        borderColor: color.DARK_BLUE,
        borderWidth: 1,
    },
    NoTextStyles: {
        color: color.DARK_BLUE,
        fontWeight: "400",
        fontSize: 13,
        fontFamily: "Poppins-Regular",
    },
    LogOutPopUpYesView: {
        flex: 1,
        backgroundColor: color.DARK_BLUE,
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 10,
        borderRadius: 4,
        paddingVertical: 7,
    },
    LogOutTextStyles: {
        color: color.WHITE,
        fontWeight: "400",
        fontSize: 13,
        fontFamily: "Poppins-Regular",
    },
    ErrorHandlerText: {
        marginTop: 9,
        color: color.GREY_COLOR,
        fontFamily: 'Poppins-Regular',
        fontSize: 12,
        fontWeight: '400'
    },
    RNDrawerItemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    RNDrawerTextStyle: {
        color: color.BLACK,
        fontSize: 15,
        fontFamily: 'Poppins-Regular',
    }
});

export default styles;