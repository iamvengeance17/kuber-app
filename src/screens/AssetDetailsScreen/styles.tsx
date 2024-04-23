import { StyleSheet } from "react-native";
import { color } from '../../utils/constants/color'


const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 8
    },
    laptopContainer: {
        flexDirection: 'row',
        padding: 10,
        opacity: 1,
        borderRadius: 6,
        backgroundColor: color.WHITE,
        shadowColor: color.GREAYSCALE,
        columnGap: 25,
        shadowOffset: {
            width: 1,
            height: 1.8,
        },
        shadowOpacity: 1,
        shadowRadius: 6,
        elevation: 10
    },
    laptopIcon: {
        height: "100%",
        width: "35%"
    }

})

export default styles