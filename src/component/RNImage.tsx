import React from 'react';
import FastImage from 'react-native-fast-image';

export type Props = {
    source: any,
    style: any
    resizeMode?: any
}

const RNImage: React.FC<Props> = (props) => {

    const { source, style, resizeMode } = props;

    return (
        <FastImage {...props} />
    );
};

export default RNImage;