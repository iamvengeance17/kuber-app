import { StyleSheet } from 'react-native';
import { color } from '../../utils/constants/color';

const styles = StyleSheet.create({
    mainView: {
        backgroundColor: '#ececec',
        height: '100%',
        width: '100%',
        padding: 20
    },
    imageView: {
        height: 65,
        width: 166,
        alignSelf: 'center',
        marginTop: 90
    },
    emailId: {
        flex: 1,
        color: 'black'
    },
    passWord: {
        flex: 1,
        color: 'black'
    },
    forgotText: {
        color: '#C11828',
        margin: 2,
        alignSelf: 'flex-end'
    },
    Button: {
        borderWidth: 1,
        padding: 10,
        width: '100%',
        backgroundColor: color.DARK_BLUE,
        borderRadius: 5,
        borderColor: color.DARK_BLUE
    },
    textButton: {
        textAlign: 'center',
        color: color.WHITE,
        fontFamily: 'Poppins-Regular',
        fontWeight: '500',
        fontSize: 18
    },
    MarginView: {
        marginTop: 20
    },
    logButton: {
        marginTop: 95
    },
    textHead: {
        marginBottom: 6,
        color: color.GREY_COLOR,
        fontFamily: 'Poppins-Regular',
        fontWeight: '400',
        fontSize: 14
    },
    otherLogo: {
        marginTop: 80
    },
    textPass: {
        color: color.GREAYSCALE,
        paddingVertical: 5,
        fontStyle: 'italic',
        fontWeight: '400',
        fontSize: 12,
        fontFamily: 'Poppins-Regular'
    },
    EmailIcon: {
        width: 20,
        height: 16,
        marginLeft: 8
    },
    EmailInput: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: color.DARK_BLUE,
        height: 40,
        borderRadius: 5
    },
    PasswordIcon: {
        width: 16,
        height: 21,
        marginLeft: 8
    }
});

export default styles;
