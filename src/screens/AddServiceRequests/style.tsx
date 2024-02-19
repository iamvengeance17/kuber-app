import { StyleSheet } from "react-native";
import { color } from "../../utils/constants/color";


const styles = StyleSheet.create({
    parentContainer:{
        flex: 1,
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
    departmentdropDown:{
        marginTop:5,
        borderWidth:1,
        borderColor:color.BLACK,
        justifyContent:'center',
        paddingLeft:10,
        paddingRight:10,
        borderRadius:5,
        height:40
    },
    requestTypeText:{
        marginTop:5,
        fontSize:18,
        fontWeight:'bold',
        color:color.BLACK
    },
    requestTypeDropDown:{
        marginTop:5,
        borderWidth:1,
        borderColor:color.BLACK,
        justifyContent:'center',
        paddingLeft:10,
        paddingRight:10,
        borderRadius:5,
        height:40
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
    priorityDropDown:{
        marginTop:5,
        borderWidth:1,
        borderColor:color.BLACK,
        justifyContent:'center',
        paddingLeft:10,
        paddingRight:10,
        borderRadius:5,
        height:50
    },
    statusText:{
        marginTop:5,
        fontSize:18,
        fontWeight:'bold',
        color:color.BLACK
    },
    statusDropDown:{
        marginTop:5,
        borderWidth:1,
        borderColor:color.BLACK,
        justifyContent:'center',
        paddingLeft:10,
        paddingRight:10,
        borderRadius:5,
        height:50
    },
    buttonContainer:{
        flexDirection:'row',
        justifyContent:'center',
        alignItems:'center' 
    },
    createButton:{
        marginTop:50,
        height:40,
        width:'40%',
        borderWidth:1,
        borderRadius:5,
        backgroundColor:color.DARK_BLUE,
        
    },
    createText:{
        textAlign: 'center',
        fontSize: 15,
        padding: 10,
        fontFamily:'Poppins-Regular',
        color:color.WHITE
    },
    
})

export default styles