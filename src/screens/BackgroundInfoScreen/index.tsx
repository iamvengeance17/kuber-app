import React, { useEffect, useState } from 'react';
import { SafeAreaView, View } from 'react-native';
import RNText from '../../component/RNText';
import { useDispatch, useSelector } from 'react-redux';
import backgroundInfoSlice, {
    backgroundInfoData,
    getBackgroundInfo
} from '../../services/slice/backgroundInfoSlice';
import apiConstant from '../../utils/constants/apiConstant';
import BackgroundInfoView from './BackgroundInfoView';
import { getSkill, skillData } from '../../services/slice/skillsSlice';
import { getSets, setsData } from '../../services/slice/setSlice';
import { styles } from './styles';
import RNActivityIndicator from '../../component/Loader';

type BackgroundInfoScreen = {
    navigation: any;
};

const BackgroundInfoScreen: React.FC<BackgroundInfoScreen> = () => {
    const dispatch = useDispatch();
    const { error, isLoading, backgroundInfo } =
        useSelector(backgroundInfoData);
    const { skill } = useSelector(skillData);
    const { sets } = useSelector(setsData);

    const [data, setData] = useState<any>([]);
    const [qualificationSet, setQualificationSet] = useState<any>([]);
    const [qualificationSkill, setQualificationSkill] = useState([]);
    const [fetching, setFetching] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] =
        useState<boolean>(false);

    useEffect(() => {
        dispatch(getBackgroundInfo(apiConstant.BACKGROUNDINFOGET) as any);
        dispatch(getSkill(apiConstant.skill) as any);
        dispatch(getSets(apiConstant.set) as any)
    }, []);

    useEffect(() => {
        if (backgroundInfo) {
            setData(backgroundInfo);
        }
        if (error) {
            errorHandlerClicked(true, error);
        }
        setFetching(isLoading);
    }, [backgroundInfo, error, isLoading]);

    useEffect(() => {
        if (skill) {
            setQualificationSkill(skill);
        }
    }, [skill]);

    useEffect(() => {
        if (sets) {
            setQualificationSet(sets);
        }
    }, [sets]);


    const errorHandlerClicked = (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => {
        setErrorHandlerVisibility(errorHandlerVisibility);
        setErrorHandlerMessage(errorHandlerMessage);
    };

    return (
        <SafeAreaView style={{flex:1}}>
            <View style={styles.parentContainer}>
                <BackgroundInfoView
                    data={data}
                    qualificationSet={qualificationSet}
                    qualificationSkill={qualificationSkill}
                    errorHandlerClicked={errorHandlerClicked}
                    errorHandlerMessage={errorHandlerMessage}
                    errorHandlerVisibility={errorHandlerVisibility}
                    fetching={fetching}
                />
                <RNActivityIndicator animating={fetching}/>
            </View>
        </SafeAreaView>
    );
};

export default BackgroundInfoScreen;
