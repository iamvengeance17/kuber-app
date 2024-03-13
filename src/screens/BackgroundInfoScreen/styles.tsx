import { StyleSheet } from "react-native";
import { color } from "../../utils/constants/color";

export const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        padding: 10,
        rowGap: 15

    },
    cardContainer: {
        backgroundColor: color.WHITE,
        padding: 10,
        borderRadius: 5,
        rowGap: 15,
        elevation:10
    },
    infoField: {
        borderWidth: 1,
        borderColor: color.BLACK,
        padding: 10,
        borderRadius: 8,
    },
    dropdown: {
        height: 50,
        borderColor: color.ACCENT_BLUE,
        borderWidth: 1,
        borderRadius: 10,
        padding: 15,
    },
    icon: {
        marginRight: 5,
    },
    label: {
        position: 'absolute',
        backgroundColor: color.WHITE,
        left: 10,
        top: -10,
        zIndex: 999,
        paddingHorizontal: 4,
        fontSize: 14,

    },
    placeholderStyle: {
        fontSize: 16,
    },
    selectedTextStyle: {
        fontSize: 16,
    },
    iconStyle: {
        width: 20,
        height: 20,
    }
})
