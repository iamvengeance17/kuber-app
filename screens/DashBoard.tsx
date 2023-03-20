import React from "react";
import { Image, ImageBackground, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

const DashBoard = () => {
    return (
        <SafeAreaView
        >
            <ScrollView>
                <View>
                    <ImageBackground
                        source={require('../Images/topBackground.png')}
                        style={styles.ImageBackTop}
                    >
                        <Text
                            style={styles.textStyle}
                        >Birthday's &</Text>
                        <Text
                            style={styles.textStyle1}
                        >Anniversaries</Text>
                    </ImageBackground>
                </View>
                <View
                    style={styles.viewText}
                >
                    <Text
                        style={styles.styleText}
                    >Happy Birthday Tudipians!</Text>
                    <View
                        style={styles.viewSeperate}
                    >
                        <View
                            style={styles.cakeImgBack}
                        >
                            <Image
                                source={require('../Images/cakelogo.png')}
                                style={styles.cakeImage}
                            />
                        </View>
                        <View
                            style={styles.textBack}
                        >
                            <Image
                            source={require('../Images/profile.png')}
                            style={styles.ImgPro}
                            />
                            <Text
                                style={styles.cakeText}
                            >Name Surname</Text>
                            <Text
                                style={styles.cakeNameText}
                            >Happy Birthday!</Text>
                        </View>
                    </View>
                </View>
                <View
                    style={styles.viewText}
                >
                    <Text
                        style={styles.styleText}
                    >Happy Tudipversary!</Text>
                    <View
                        style={styles.viewSeperate}
                    >
                        <View
                            style={styles.cakeImgBack}
                        >
                            <Image
                                source={require('../Images/cakelogo.png')}
                                style={styles.cakeImage}
                            />
                        </View>
                        <View
                            style={styles.textBack}
                        >
                            <Image
                            source={require('../Images/profile.png')}
                            style={styles.ImgPro}
                            />
                            <Text
                                style={styles.cakeText}
                            >Name Surname</Text>
                            <Text
                                style={styles.cakeNameText}
                            >Happy Birthday!</Text>
                        </View>
                    </View>
                </View>
                
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    mainView: {
        flex: 1,
        backgroundColor: '#F8F8F8',
    },
    ImageBackTop: {
        height: 120,
        width: "100%",
        borderRadius: 20,
        position: 'relative',
        resizeMode: 'contain'
    },
    textStyle: {
        fontWeight: '400',
        fontSize: 25,
        color: '#2F2F2F',
        textAlign: 'center',
        marginTop: 30
    },
    textStyle1: {
        fontWeight: '400',
        fontSize: 25,
        color: '#2F2F2F',
        textAlign: 'center'
    },
    cakeText: {
        textAlign: 'center',
        fontSize: 20
    },
    cakeNameText: {
        textAlign: 'center',
        fontSize: 15
    },
    cakeImage: {
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
    },
    viewSeperate: {
        justifyContent: 'flex-start',
        flexDirection: 'row',
        left: 10,
        elevation: 10,
        shadowOpacity: 10,
        display: 'flex',
        shadowRadius: 20,
        shadowColor: '#00000040'
    },
    cakeImgBack: {
        backgroundColor: '#FFDFAC',
        height: 150,
        width: 50
    },
    textBack: {
        backgroundColor: '#FFFFFF',
        height: 150,
        width: 170,
        borderTopRightRadius: 10,
        borderBottomRightRadius: 10
    },
    viewText: {
        margin: 10
    },
    styleText: {
        left: 10,
        fontSize:20,
        color:'#193C6C',
        fontWeight:'bold',
        paddingBottom:20,
        paddingTop:20
    },
    ImgPro:{
        height:80,
        width:80,
        borderWidth:1,
        borderRadius:100,
        alignSelf:'center'
    }
})

export default DashBoard;