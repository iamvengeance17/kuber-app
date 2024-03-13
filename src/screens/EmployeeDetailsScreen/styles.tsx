import { StyleSheet } from 'react-native';
import { color } from '../../utils/constants/color';

export default StyleSheet.create({
    container: {
        padding: 16,
        gap:20
    },
    headerContainer: {
        backgroundColor: color.WHITE,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20
    },
    headerText: {
        fontSize: 18,
        color: color.BLACK
    },
    cardWrapper: {
        padding: 16,
        elevation: 10,
        backgroundColor: color.WHITE,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 14
    },
    profileWrapper: {
        width: 120,
        aspectRatio: 1 / 1,
        borderRadius: 200,
        elevation:4
    },
    manegerProfileWrapper: {
        width: 40,
        aspectRatio: 1 / 1,
        borderRadius: 200
    },
    drsListWrapper: {
        width: '100%',
        gap:12
    },
    placeHolderValueWrapper:{
        alignItems:"center"
    },
    title: {
        fontSize: 24,
        fontWeight: '600',
        color: color.BLACK
    },
    subTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: color.BLACK
    },
    placeHolder: {
        fontSize: 14,
        fontWeight: '400',
        color: color.BLACK
    },
    PlaceValue: {
        fontSize: 16,
        fontWeight: '500',
        color: color.BLACK
    },
    cardTitle:{
        fontSize:20,
        fontWeight:'500',
        color:color.BLACK,
        width:'100%'
    },
    cardTouch:{
        alignItems:"center",
        gap:10
    }
});
