import { StyleSheet } from 'react-native';
import { color } from '../../utils/constants/color';

const styles = StyleSheet.create({
    tableView: {
        margin: 20,
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#193C6C',
        borderRadius: 5,
        overflow: 'hidden'
    },
    headerView: {
        backgroundColor: '#193C6C',
        borderTopRightRadius: 4,
        borderTopLeftRadius: 4,
        borderBottomWidth: 1,
        borderBottomColor: '#193C6C'
    },
    headerLunch: {
        fontWeight: '600',
        fontSize: 16,
        fontFamily: 'Poppins-Regular',
        color: '#fff',
        marginLeft: 5
    },
    headerDinner: {
        fontWeight: '600',
        fontSize: 16,
        color: color.WHITE,
        marginLeft: 5,
        fontFamily: 'Poppins-Regular'
    },
    headerDinnerView: {
        backgroundColor: '#193C6C',
        borderTopRightRadius: 4,
        borderTopLeftRadius: 4,
        borderBottomWidth: 1,
        borderBottomColor: '#193C6C'
    },
    ButtonView: {
        width: 60,
        position: 'absolute',
        right: 20,
        bottom: 20
    },
    ImgButton: {
        height: 56,
        width: 56,
        resizeMode: 'cover',
        justifyContent: 'center',
        alignItems: 'center'
    },
    TextButton: {
        color: 'white',
        fontSize: 15,
        textAlign: 'center',
        fontWeight: '400',
        height: 60,
        width: 60,
        marginTop: 10
    },
    imgHistory: {
        height: 20,
        width: 20,
        borderWidth: 1,
        borderColor: 'red'
    },
    rowStyle: {
        borderBottomWidth: -2,
        margin: -7,
        marginLeft: 5
    },
    itemStyles: {
        fontFamily: 'Poppins-Regular',
        fontWeight: '400',
        fontSize: 14,
        color: color.GREY_COLOR
    },
    plusImage: {
        height: 20,
        width: 36,
        resizeMode: 'contain'
    },
    FoodNotAvailable: {
        height: 137,
        width: 123
    },
    TextDataLunch: {
        fontFamily: 'Poppins-Regular',
        fontWeight: '400',
        fontSize: 14,
        textTransform: 'capitalize',
        color: 'white'
    },
    TextDataDinner: {
        fontFamily: 'Poppins-Regular',
        fontWeight: '400',
        fontSize: 14,
        textTransform: 'capitalize',
        color: 'white'
    },
    mainViewstyles: {
        backgroundColor: '#fff',
        flexDirection: 'row',
        paddingVertical: 21
    }
});

export default styles;