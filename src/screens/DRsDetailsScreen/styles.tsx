import { StyleSheet } from 'react-native';
import { color } from '../../utils/constants/color';

export default StyleSheet.create({
    container: {
        padding: 16,
        gap: 20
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
        elevation: 2,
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
        elevation: 4,
        backgroundColor: color.BLACK + 10
    },
    DRsProfile: {
        width: 70,
        aspectRatio: 1 / 1,
        borderRadius: 200,
        elevation: 4,
        backgroundColor: color.BLACK + 10
    },
    placeHolderValueWrapper: {
        alignItems: 'center',
        width: '50%'
    },
    titleSkeleton: {
        padding: 20,
        backgroundColor: color.BLACK + 10,
        width: '60%',
        borderRadius: 20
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
    contactContainer: {
        flexDirection: 'row',
        gap: 10,
        alignItems: "center"
    },
    PlaceValueContact: {
        fontSize: 16,
        fontWeight: '500',
        color: color.DARK_BLUE,
        width: '90%',
    },
    Button: {
        width: '100%',
        backgroundColor: color.WHITE,
        borderRadius: 8,
        borderWidth:2,
        borderColor:color.DARK_BLUE,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row'
    },
    buttonText: {
        fontSize: 20,
        marginVertical: 10,
        color: color.DARK_BLUE,
        fontWeight:'bold',
        textAlign: 'center',
        width: '80%'
    }
});
