import { StyleSheet } from "react-native";
import { color } from "../../utils/constants/color";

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
        backgroundColor: '#fff',
        justifyContent: 'center',
        paddingBottom: 11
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
        borderTopRightRadius: 8,
        borderBottomRightRadius: 8,
        justifyContent: 'center',
        alignItems: 'center'
    },
    cardTopRightText: {
        fontWeight: '600',
        fontSize: 10,
        fontFamily: 'Poppins-Regular',
        color: '#fff'
    },
    cakeImgBack: {
        backgroundColor: '#FFDFAC',
        height: 150,
        width: 50
    },
    cakeImgBack1: {
        backgroundColor: '#BFDAFF',
        height: 150,
        width: 50
    },
    viewText: {
        marginLeft: 12,
        marginBottom: 41
    },
    
    styleText: {
        left: 10,
        fontSize: 18,
        color: '#193C6C',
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
        borderTopRightRadius: 8,
        borderBottomRightRadius: 8,
        justifyContent: 'center',
        alignItems: 'center'
    }
});

export default styles;