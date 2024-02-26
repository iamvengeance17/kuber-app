import React from 'react';
import {
    SafeAreaView,
    TextInput,
    TouchableOpacity,
    View,
    Linking
} from 'react-native';
import styles from './styles';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Spinner from '../../component/Loader';
import ErrorHandlerPopup from '../../component/ErrorHandlerPopup';
import { color } from '../../utils/constants/color';
import { stringText } from '../../utils/constants/stringsText';
import RNText from '../../component/RNText';
import RNImage from '../../component/RNImage';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export type Props = {
    passwordErrorMessage: String;
    loader: Boolean;
    emailError: String;
    getUserName: (text: string) => void;
    getPassWord: (text: string) => void;
    loggedIn: () => any;
    errorHandlerVisibility: any;
    errorHandlerMessage: any;
    errorHandlerClicked: (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => void;
    showPassword: any;
    toggleShowPassword: any;
    onGoogleButtonPress:()=>void;
};

const LoginView = (props: Props) => {
    const {
        passwordErrorMessage,
        loader,
        emailError,
        getUserName,
        getPassWord,
        loggedIn,
        errorHandlerVisibility,
        errorHandlerMessage,
        errorHandlerClicked,
        showPassword,
        toggleShowPassword,onGoogleButtonPress
    } = props;

    const CopyRightString = stringText.CopyRightString;
    const CopyRightStringArray = CopyRightString.split(' ');

    

    return (
        <>
            <KeyboardAwareScrollView style={styles.mainView}>
                <SafeAreaView>
                    <RNImage
                        source={require('../../assets/Images/KuberFinalLogo.png')}
                        resizeMode="contain"
                        style={styles.imageView}
                    />
                    <View style={styles.otherLogo}>
                        <RNText style={styles.textHead}>
                            {stringText.EmailText}
                        </RNText>
                        <View
                            style={[
                                styles.EmailInput,
                                emailError.length > 0 && {
                                    borderColor: color.DARK_RED
                                }
                            ]}
                        >
                            <RNImage
                                source={require('../../assets/Images/Emailicon.png')}
                                style={styles.EmailIcon}
                            />
                            <TextInput
                                style={styles.emailId}
                                selectionColor={color.DARK_BLUE}
                                returnKeyType="done"
                                keyboardType="email-address"
                                onChangeText={(text: string) =>
                                    getUserName(text)
                                }
                                autoCapitalize="none"
                            />
                        </View>
                        {emailError && (
                            <RNText style={styles.textPass}>
                                {emailError}
                            </RNText>
                        )}
                        <View style={styles.MarginView}>
                            <RNText style={styles.textHead}>
                                {stringText.PasswordText}
                            </RNText>
                            <View
                                style={[
                                    styles.EmailInput,
                                    passwordErrorMessage.length > 0 && {
                                        borderColor: color.DARK_RED
                                    }
                                ]}
                            >
                                <RNImage
                                    source={require('../../assets/Images/Passwordicon.png')}
                                    style={styles.PasswordIcon}
                                />

                                <TextInput
                                    style={styles.passWord}
                                    onChangeText={(passWord: string) =>
                                        getPassWord(passWord)
                                    }
                                    selectionColor={color.DARK_BLUE}
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    secureTextEntry={!showPassword}
                                    // secureTextEntry={true}
                                    returnKeyType="go"
                                    placeholderTextColor={color.GREY_COLOR}
                                    onSubmitEditing={() => {
                                        loggedIn();
                                    }}
                                />
                                <MaterialCommunityIcons
                                    name={showPassword ? 'eye-off' : 'eye'}
                                    size={24}
                                    color="#aaa"
                                    style={styles.icon}
                                    onPress={toggleShowPassword}
                                />
                            </View>
                            <View>
                                {passwordErrorMessage && (
                                    <RNText style={styles.textPass}>
                                        {passwordErrorMessage}
                                    </RNText>
                                )}
                            </View>
                        </View>
                        <View style={styles.logButton}>
                            <TouchableOpacity
                                style={styles.Button}
                                onPress={() => loggedIn()}
                            >
                                <RNText style={styles.textButton}>
                                    {stringText.LoginText}
                                </RNText>
                            </TouchableOpacity>
                        </View>
                        {/* <View style={styles.logInWithGoogleButton}>
                            <TouchableOpacity
                                style={styles.Button}
                                onPress={() => onGoogleButtonPress()}
                            >
                                <RNText style={styles.textButton}>
                                    {stringText.LoginInWithGoogleText}
                                </RNText>
                            </TouchableOpacity>
                        </View> */}
                        <RNText
                            style={[
                                styles.copyRightText,
                                { textAlign: 'center', marginTop: 10 }
                            ]}
                        >
                            {CopyRightStringArray?.map((text: string) => {
                                if (text === 'XXXXX.') {
                                    return (
                                        <RNText
                                            onPress={() => {
                                                Linking.openURL(
                                                    'https://tudip.com/'
                                                );
                                            }}
                                            style={[
                                                styles.copyRightText,
                                                { color: '#C11728' }
                                            ]}
                                        >
                                            {stringText.TudipTechnologies}
                                            {` `}
                                        </RNText>
                                    );
                                }
                                if (text === 'YYYYY.') {
                                    return (
                                        <RNText
                                            onPress={() => {
                                                Linking.openURL(
                                                    'https://tudip.com/privacy-policy/'
                                                );
                                            }}
                                            style={[
                                                styles.copyRightText,
                                                { color: '#C11728' }
                                            ]}
                                        >
                                            {stringText.PrivacyPolicy}
                                            {` `}
                                        </RNText>
                                    );
                                }
                                return (
                                    <RNText style={styles.copyRightText}>
                                        {text}
                                        {` `}
                                    </RNText>
                                );
                            })}
                        </RNText>
                    </View>
                </SafeAreaView>
            </KeyboardAwareScrollView>
            <Spinner animating={loader} />
            <ErrorHandlerPopup
                visible={errorHandlerVisibility}
                errorHandlerMessage={errorHandlerMessage}
                errorHandlerClicked={errorHandlerClicked}
            />
        </>
    );
};

export default LoginView;
