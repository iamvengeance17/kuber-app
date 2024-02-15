import React, { useEffect, useState } from 'react';
import { stringText } from '../../utils/constants/stringsText';
import EditServiceRequestsView from './EditServiceRequestsView';
import { httpGet } from '../../utils/http';

export type Props = {
    navigation: any
}

const EditServiceRequests = (props: Props) => {
    const { navigation } = props;

    return (
        <EditServiceRequestsView
        />
    );
};

export default EditServiceRequests;
