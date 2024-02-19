import React from 'react';
import AddServiceRequestsView from './AddServiceRequestsView';

export type Props = {
    navigation: any;
};

const AddServiceRequests = (props: Props) => {
    const { navigation } = props;
    
    return (
        <AddServiceRequestsView />
    );
};

export default AddServiceRequests;
