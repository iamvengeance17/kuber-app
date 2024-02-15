import { StyleSheet } from 'react-native';
import { color } from '../../../utils/constants/color';

const styles = StyleSheet.create({
    mainSafeAreaView: {
        flex: 1
    },
    SearchServiceRequestButtonText: {
        borderWidth: 1,
        paddingHorizontal: 10,
        borderRadius: 5,
        borderColor: color.DARK_BLUE,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        margin: 10
    },
  
    ServiceRequestButtonText: {
        textAlign: 'left',
        fontSize: 15,
        fontFamily: 'Poppins-Regular',
        flex: 1
    },
    NewServiceRequestButton: {
        borderWidth: 1,
        paddingHorizontal: 10,
        height: 48,
        borderRadius: 10,
        borderColor: color.DARK_BLUE,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap:10
    },
    tableTitleWrapper: {
        width: 140,
        marginRight:6
    },
    tableTitleText:{
        color: color.WHITE,
        fontSize: 15,
        fontWeight:'900',
        fontFamily: 'Poppins-Regular'
    },
    tableValueTextWrapper: {
        width: 140,
        marginRight:6
    },
    tableValueText: {
        color: color.GREY_COLOR,
        fontSize: 15,
        fontFamily: 'Poppins-Regular'
    },
    ButtonView: {
        position: 'absolute',
        right: 20,
        bottom: 20,
        height: 56,
        width: 56,
        resizeMode: 'cover',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor:color.ACCENT_BLUE,
        borderRadius:100
    },
});

export default styles;
