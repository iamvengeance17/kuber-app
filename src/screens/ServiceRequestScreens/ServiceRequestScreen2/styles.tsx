import { StyleSheet } from 'react-native';
import { color } from '../../../utils/constants/color';

const styles = StyleSheet.create({
    mainSafeAreaView: {
        padding: 10,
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
        marginBottom: 10
    },
  
    ServiceRequestButtonText: {
        textAlign: 'left',
        fontSize: 15,
        fontFamily: 'Poppins-Regular',
        flex: 1
    },
    tableTitleWrapper: {
        backgroundColor: color.ACCENT_BLUE,
        flexDirection: 'row',
        padding: 10,
        width: '100%',
    },
    tableTitleText: {
        color: color.WHITE,
        fontSize: 15,
        fontWeight: '900',
        fontFamily: 'Poppins-Regular',
    },
    tableValueTextWrapper: {
        borderBottomWidth: 1,
        borderBottomColor: color.OFF_WHITE,
        paddingVertical: 10,
    },
    tableValueText: {
        color: color.GREY_COLOR,
        fontSize: 15,
        fontFamily: 'Poppins-Regular',
        flexWrap: 'wrap',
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
        backgroundColor: color.ACCENT_BLUE,
        borderRadius: 100
    }
});

export default styles;
