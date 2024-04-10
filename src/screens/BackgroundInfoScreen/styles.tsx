import { StyleSheet } from 'react-native';
import { color } from '../../utils/constants/color';

export const styles = StyleSheet.create({
    parentContainer: {
        // backgroundColor: color.WHITE,
        paddingHorizontal: 10,
        borderRadius: 5,
        rowGap: 15,
        flex: 1
    },
    tableTopTitleTextWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 6,
        alignItems: 'center',
        flexWrap: 'wrap',
        columnGap: 10,
        paddingHorizontal: 16,
        marginTop:5
    },
    title: {
        fontSize: 20,
        fontWeight: '800',
        textAlign: 'center',
        marginVertical: 10,
        color: color.ACCENT_BLUE
    },
    mainContainer: {
        flex: 1,
        padding: 14,
        rowGap: 15
    },
    cardContainer: {
        backgroundColor: color.ACCENT_BLUE,
        padding: 10,
        borderRadius: 5,
        rowGap: 15,
        elevation: 5,
        marginVertical: 4
    },
    seletedCard: {
        backgroundColor: color.WHITE,
        padding: 10,
        borderTopRightRadius:0,
        borderTopLeftRadius:0,
        borderBottomRightRadius:5,
        borderBottomLeftRadius:5,
        rowGap: 15,
        elevation: 5
    },
    cardTitle: {
        color: color.BLACK,
        fontSize: 16,
        fontWeight: '600',
        paddingVertical:8,
        width:"95%",
        paddingLeft:0
        
    },
    lebelStyle: {
        marginLeft: 5,
        fontWeight: '400',
        fontSize: 14
    },
    infoField: {
        borderWidth: 1,
        borderColor: color.BLACK,
        padding: 10,
        borderRadius: 8
    },
    dropdown: {
        height: 50,
        borderColor: color.ACCENT_BLUE,
        borderWidth: 1,
        borderRadius: 10,
        padding: 15
    },
    icon: {
        marginRight: 5
    },
    label: {
        position: 'absolute',
        backgroundColor: color.WHITE,
        left: 10,
        top: -10,
        zIndex: 999,
        paddingHorizontal: 4,
        fontSize: 14
    },
    placeholderStyle: {
        fontSize: 16
    },
    selectedTextStyle: {
        fontSize: 16
    },
    iconStyle: {
        width: 20,
        height: 20
    }
});
