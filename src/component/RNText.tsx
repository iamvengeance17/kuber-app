import React from 'react';
import { Text } from 'react-native';

export type Props = {
  children: any,
  style?: any,
  numberOfLines?: number,
}

const RNText: React.FC<Props> = (props) => {
  const {
    children,
    numberOfLines,
    style
  } = props;

  return (
    <Text numberOfLines={numberOfLines} {...props} style={style}>
      {children}
    </Text>
  );
};

export default RNText;
