import React from 'react';
import { TouchableOpacity } from 'react-native';

export type Props = {
  children: any,
  style?: any,
  numberOfLines?: number,
}

const RNButton: React.FC<Props> = (props) => {
  const {
    children,
    numberOfLines,
    style
  } = props;

  return (
    <TouchableOpacity  {...props} style={style}>
      {children}
    </TouchableOpacity>
  );
};

export default RNButton;
