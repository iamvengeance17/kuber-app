import { StyleSheet } from "react-native";
import { color } from "../../utils/constants/color";

const styles = StyleSheet.create({
    InButton: {
        borderWidth: 1,
        width: 160,
        height: 48,
        borderRadius: 10,
        borderColor: color.DARK_BLUE
    },
    InButtonText: {
        textAlign: 'center',
        fontSize: 15,
        padding: 10,
        fontFamily:'Poppins-Regular',
    },
    buttonView: {
        justifyContent: 'space-evenly',
        flexDirection: 'row'
    },
    mainView: {
        flex:1
    },
    OutButton: {
        borderWidth: 1,
        width: 160,
        height: 48,
        borderRadius: 10,
        borderColor: color.DARK_BLUE
    },
    OutButtonText: {
        textAlign: 'center',
        fontSize: 15,
        padding: 10,
        fontFamily:'Poppins-Regular',
    },
    textHead: {
        color: color.GREY_COLOR,
        fontSize: 15,
        margin: 16,
        fontFamily:'Poppins-Regular',
    },
    qrImg: {
        flex: 1,
        alignSelf: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        height: 280,
        width: 280,
        margin: 25
    },
    ImgView: {
        alignSelf: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        margin: 16,
        height: 327,
        width: 327,
        borderColor: color.DARK_BLUE
    }
})

export default styles;