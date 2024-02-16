import React, { useEffect, useState } from 'react';
import { stringText } from '../../utils/constants/stringsText';
import EditServiceRequestsView from './EditServiceRequestsView copy';
import { httpGet } from '../../utils/http';
import AddServiceRequestsView from './AddServiceRequestsView';

export type Props = {
navigation: any,
route:any;
}

const EditServiceRequests = (props: Props) => {
const { navigation, route } = props;

const {title, ticketID} = route.params;

return (
        ticketID ? 
<EditServiceRequestsView
    title={title}
    ticketID={ticketID}
/> :
<AddServiceRequestsView /> )
};

export default EditServiceRequests;
