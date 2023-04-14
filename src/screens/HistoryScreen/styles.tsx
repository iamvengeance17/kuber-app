import { StyleSheet } from 'react-native';
import { color } from '../../utils/constants/color';

const styles = StyleSheet.create({
    mainView: {
        backgroundColor: color.OFF_WHITE,
        flex: 1
    },
    containerView: {
        flexDirection: 'row'
    },
    calenderView: {
        flex: 1,
        alignSelf: 'center',
        justifyContent: 'center',
        padding: 10,
        height: 18,
        width: 20,
        resizeMode: 'contain'
    },
    inputText: {
        borderWidth: 1,
        borderColor: color.DARK_BLUE,
        width: 99,
        height: 39,
        borderRadius: 5,
        backgroundColor: color.WHITE,
        fontWeight: '400',
        fontSize: 12,
        color: color.GREY_COLOR,
        fontFamily: 'Poppins-Regular'
    },
    TextImg: {
        flexDirection: 'row',
        justifyContent: 'space-around'
    },
    ButtonImg: {
        flexDirection: 'row',
        justifyContent: 'space-around'
    },
    TextImg1: {
        flexDirection: 'row',
        justifyContent: 'space-around'
    },
    textOrder: {
        margin: 16,
        color: color.GREY_COLOR,
        fontSize: 14,
        fontWeight: '600',
        fontFamily: 'Poppins-Regular'
    },
    tableView: {
        margin: 20,
        backgroundColor: 'white',
        borderWidth: 1
    },
    ImgView: {
        padding: 10,
        borderWidth: 1,
        borderColor: color.DARK_BLUE,
        marginLeft: 5,
        height: 39,
        width: 39,
        borderRadius: 5
    },
    textK: {
        color: color.GREY_COLOR,
        fontSize: 14,
        fontWeight: '400',
        fontFamily: 'Poppins-Regular'
    },
    textHead: {
        fontWeight: '400',
        fontSize: 12,
        color: color.GREY_COLOR,
        textAlign: 'center'
    },
    rowStyle: {
        borderBottomWidth: 1,
        borderColor: 'red'
    },
    searchButton: {
        display: 'flex',
        marginBottom: 10,
        borderWidth: 2,
        width: 200,
        height: 50,
        backgroundColor: color.DARK_BLUE,
        alignSelf: 'center',
        borderColor: 'white',
        borderRadius: 15,
        justifyContent: 'center'
    },
    searchText: {
        color: 'white',
        alignContent: 'center',
        alignSelf: 'center'
    },
    headerView: {
        backgroundColor: color.WHITE,
        borderBottomWidth: 1,
        borderBottomColor: 'black'
    },
    headerLunch: {
        fontWeight: '400',
        fontSize: 12,
        color: color.GREY_COLOR,
        textAlign: 'center'
    },
    head: {
        height: 44,
        backgroundColor: '#fff'
    },
    headText: {
        fontWeight: '900',
        fontSize: 14,
        color: color.GREY_COLOR,
        textAlign: 'center',
        fontFamily: 'Poppins-Regular'
    },
    text: {
        fontWeight: '400',
        fontSize: 12,
        color: color.GREY_COLOR,
        textAlign: 'center',
        fontFamily: 'Poppins-Regular',
        margin: 12
    }
});

export default styles;