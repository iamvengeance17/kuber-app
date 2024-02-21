import { StyleSheet } from "react-native";
import { color } from "../../utils/constants/color";


const styles = StyleSheet.create({
    parentContainer:{
        // flex: 1,
        backgroundColor:color.WHITE,
        padding:16,
        justifyContent: 'space-between',   
    },
    homeWrapper: {},
    importantSign:{
        color:'red',letterSpacing:8
    },
    departmentTxt:{
        fontSize:18,
        fontWeight:'bold',
        color:color.BLACK
    },
    dropDown:{
        marginTop:5,
        borderWidth:1,
        borderColor:color.BLACK,
        justifyContent:'center',
        paddingLeft:10,
        paddingRight:10,
        borderRadius:5,
        height:40,
        color:color.ACCENT_BLUE
    },
    requestTypeText:{
        marginTop:5,
        fontSize:18,
        fontWeight:'bold',
        color:color.BLACK
    },
    titleText:{
        marginTop:5,
        fontSize:18,
        fontWeight:'bold',
        color:color.BLACK
    },
    titleTextInput:{
        marginTop:5,
        borderWidth:1,
        borderColor:color.BLACK,
        borderRadius:5,
        height:40,
        paddingLeft:10,
        paddingRight:10,
    },
    descriptionText:{
        marginTop:5,
        fontSize:18,
        fontWeight:'bold',
        color:color.BLACK
    },
    descriptionTextInput:{
        marginTop:5,
        borderWidth:1,
        borderColor:color.BLACK,
        borderRadius:5,
        height:60,
        paddingLeft:10,
        paddingRight:10,
    },
    priorityText:{
        marginTop:5,
        fontSize:18,
        fontWeight:'bold',
        color:color.BLACK
    },
    statusText:{
        marginTop:5,
        fontSize:18,
        fontWeight:'bold',
        color:color.BLACK
    },
    buttonContainer:{
        flexDirection:'row',
        justifyContent:'center',
        alignItems:'center'
    },
    createButton:{
        marginTop:50,
        borderWidth:1,
        backgroundColor:color.DARK_BLUE,
        width: 160,
        height: 48,
        borderRadius: 10,
        borderColor: color.DARK_BLUE ,
        marginBottom:214,    
    },
    createText:{
        textAlign: 'center',
        fontSize: 15,
        padding: 12,
        color:color.WHITE,
        
    },
    
})

export default styles