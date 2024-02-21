import React from 'react';
import { TextInput } from 'react-native';

export type Props = {
  children: any,
  style?: any,
  numberOfLines?: number,
  multiline?: any
}

const RNTextInput: React.FC<Props> = (props) => {
  const {
    children,
    numberOfLines,
    multiline,
    style
  } = props;

  return (
    <TextInput  {...props} style={style}
    />
  );
};

export default RNTextInput;
