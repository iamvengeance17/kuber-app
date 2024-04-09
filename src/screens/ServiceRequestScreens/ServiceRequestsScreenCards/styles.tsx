import { StyleSheet } from 'react-native';
import { color } from '../../../utils/constants/color';

const styles = StyleSheet.create({
    mainSafeAreaView: {
        flex: 1,
    },

    filterWrapper: {
        flexDirection: 'row',
        marginVertical:8,
        gap:20,
    },

    dropDown: {
        flex:1,
        marginTop: 5,
        borderWidth: 1,
        borderColor: color.BLACK,
        justifyContent: 'center',
        paddingLeft: 10,
        paddingRight: 10,
        borderRadius: 5,
        height: 40
    },
    serviceRequestsCardWrapper: {
        marginVertical: 10,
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
    },

    // Service Requests Card style

    serviceRequestsCard: {
        backgroundColor: color.WHITE,
        marginVertical: 6,
        elevation: 4,
        borderRadius: 6,
        paddingVertical: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative'
    },
    flexCenter: {
        alignItems: 'center',
        gap: 10
    },
    flexRow:{
        flexDirection:'row',
        alignItems:'center',
        gap:4
    },
    serviceRequestsCardLeftContent: {
        flexDirection: 'row',
        gap: 20,
        paddingHorizontal: 12,
        maxWidth: '70%',
    },
    srIdWrapper: {
        padding: 10,
        borderRadius: 6,
        backgroundColor: color.DARK_BLUE,
        maxWidth:120,
    },
    srIdText: {
        fontSize: 14,
        fontWeight: '500',
        letterSpacing: 2,
        color: color.WHITE,
        flexWrap:'wrap',
        textAlign:'center'
    },
    priorityWrapper: {
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity:0.2,
        shadowColor: 'black',
        padding: 4,
        borderRadius: 6,
        borderWidth: 1,
        elevation: 1,
        backgroundColor: color.WHITE,
        borderColor: color.BLACK + 10,
        width: '100%',
        alignItems: 'center'
    },
    priorityText: {
        fontSize: 14,
        fontWeight: '500',
        color: color.BLACK
    },
    srTitleWrapper: {
        flex: 1,
        gap:6,
        justifyContent:'center'
    },
    titleText: {
        fontSize: 18,
        fontWeight: '500',
        color: color.BLACK,
        flexWrap: 'wrap'
    },
    departmentText: {
        fontSize: 14,
        fontWeight: '400',
        color: color.BLACK
    },
    srTypeText: {
        fontSize: 12,
        fontWeight: '400',
        color: color.BLACK
    },
    lineBreak:{
        width:1,
        height:'100%',
        backgroundColor:color.BLACK+20
    },
    serviceRequestsCardRightContent: {
        
        flex: 1,
        paddingHorizontal: 12,
        alignItems:'center',
    },
    createdByText: {
        fontSize: 12,
        fontWeight: '400',
        color: color.BLACK
    },
    createdAtText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: color.ACCENT_BLUE,
        textAlign: 'center',
    },
    activityIndicatorContainerSR: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical:10
    },
    spinnerStyleSR: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        opacity: 0.8,
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0)'
    },
    spinnerStyle1SR: {
        alignItems: 'center',
        justifyContent: 'center',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
    },
});

export default styles;
