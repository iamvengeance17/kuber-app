import React, { Ref } from 'react';
import {
    ActivityIndicator,
    FlatList,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    View
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Spinner from '../../component/Loader';
import ErrorHandlerPopup from '../../component/ErrorHandlerPopup';
import RNText from '../../component/RNText';
import BackgroundInfoCard from './BackgroundInfoCard';
import { styles } from './styles';
import { color } from '../../utils/constants/color';

type Props = {
    data: any;
    fetching: boolean;
    errorHandlerVisibility: boolean;
    errorHandlerMessage: string;
    errorHandlerClicked: (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => void;
    qualificationSet: any,
    qualificationSkill: any
};

const BackgroundInfoView: React.FC<Props> = ({
    data,
    fetching,
    errorHandlerVisibility,
    errorHandlerMessage,
    errorHandlerClicked,
    qualificationSet,
    qualificationSkill
}) => {
    const renderItem = ({ item }: { item: any }) => {

        console.log(qualificationSet, item);


        return (
            <BackgroundInfoCard data={item} />
        )
    }

    return (
        <SafeAreaView>
            <ScrollView>
                <View style={styles.mainContainer}>
                    <RNText style={{ fontSize: 20, fontWeight: '800', textAlign: "center", marginVertical: 10, color: color.ACCENT_BLUE }}>
                        Background Information
                    </RNText>
                    <RNText>
                        hdfj
                    </RNText>
                    <RNText>
                        Graduate school level
                    </RNText>
                    <Spinner animating={fetching} />
                    <ErrorHandlerPopup
                        visible={errorHandlerVisibility}
                        errorHandlerMessage={errorHandlerMessage}
                        errorHandlerClicked={errorHandlerClicked}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default BackgroundInfoView;
