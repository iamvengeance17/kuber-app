import { StyleSheet } from "react-native";
import { color } from "../../utils/constants/color";

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: color.WHITE,
        marginVertical: 20
    },
    dropDown: {
        marginTop: 5,
        borderWidth: 1,
        borderColor: color.BLACK,
        justifyContent: 'center',
        paddingLeft: 10,
        paddingRight: 10,
        borderRadius: 5,
        height: 40,
        backgroundColor: color.WHITE
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        margin: 10,
    },
    tableValuesWrapper: {
        flexDirection: 'row',
        gap: 40,
        borderBottomWidth: 2,
        borderColor: color.BACKGROUND_COLOR,
        paddingHorizontal: 10
    },
    tableTitleWrapper: {
        backgroundColor: color.ACCENT_BLUE,
        flexDirection: 'row',
        width: '100%',
        padding: 10
    },
    tableTitleText: {
        color: color.WHITE,
        fontSize: 14,
        fontWeight: '900',
        fontFamily: 'Poppins-Regular',
        width: 180,
        paddingHorizontal: 20,
        alignSelf: 'center',
        alignContent: 'center',
        alignItems: 'center',
        justifyContent: 'center'

    },
    tableValueTextWrapper: {
        paddingVertical: 8,
        backgroundColor: color.WHITE
    },
    tableValueText: {
        color: color.GREY_COLOR,
        fontSize: 14,
        fontWeight: '900',
        fontFamily: 'Poppins-Regular',
        width: 180,
        paddingHorizontal: 20,
        alignSelf: 'center',
        alignContent: 'center',
    },
    reportTimeTitle: {
        textAlign: "center",
        margin: 10,
        fontWeight: "bold"
    },
    noDataText: {
        paddingLeft: 30,
        paddingTop: 10,
        fontWeight: 'bold'
    }
})
export default styles;