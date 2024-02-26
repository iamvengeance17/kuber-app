import React , {  useState} from "react";
import DrsOnLeaveView from "./DRsOnLeaveView";



export type Props = {
    navigation: any
}

const DRsOnLeaveScreenCards = (props:Props) => {
    const { navigation } = props;

    const [status, setStatus] = useState<string>('');
    const [month, setMonth] = useState<string>('');

    const [searchText,setSearchText] = useState<string>('')
    
    const [actionPopupVisibility, setActionPopupVisibility] = useState<boolean>(false);

    const actionButtonClicked = (isVisible: boolean) => {
        setActionPopupVisibility(!isVisible);
    };


    return(
        <DrsOnLeaveView
        setStatus={setStatus}
        setMonth={setMonth}
        status={status}
        month={month}
        isVisible={actionPopupVisibility}
        actionButtonClicked={actionButtonClicked}
        navigation={navigation}
        setActionPopupVisibility={setActionPopupVisibility}
        setSearchText={setSearchText}
        searchText={searchText}
        />
    );
};

export default DRsOnLeaveScreenCards;