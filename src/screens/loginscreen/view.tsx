import React from 'react';
import {
    Image,
    SafeAreaView,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import styles from './styles';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Spinner from '../../component/Loader';
import ErrorHandlerPopup from '../../component/ErrorHandlerPopup';
import { color } from '../../utils/constants/color';
import { stringText } from '../../utils/constants/stringsText';
import RNText from '../../component/RNText';
import RNImage from '../../component/RNImage';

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
        errorHandlerClicked
    } = props;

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
                        <RNText style={styles.textHead}>{stringText.EmailText}</RNText>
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
                                selectionColor= "#193C6D"
                                returnKeyType="done"
                                keyboardType="email-address"
                                onChangeText={(text: string) =>
                                    getUserName(text)
                                }
                            />
                        </View>
                        {emailError && (
                            <RNText style={styles.textPass}>{emailError}</RNText>
                        )}
                        <View style={styles.MarginView}>
                            <RNText style={styles.textHead}>{stringText.PasswordText}</RNText>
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
                                    selectionColor="#193C6D"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    secureTextEntry={true}
                                    returnKeyType="go"
                                    placeholderTextColor={'black'}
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
                                <RNText style={styles.textButton}>Login</RNText>
                            </TouchableOpacity>
                        </View>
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
