import React from 'react';
import { TextInput } from 'react-native';
import styles from './Styles';
import { color } from '../utils/constants/color';

export type Props = {
  style?: any,
  numberOfLines?: number,
  isMultiline?: boolean,
  placeHolder:string,
  inputValue:string,
  editable?:boolean,
  handelOnChange:(value:string)=>void,
}

const RNTextInput: React.FC<Props> = (props) => {
  const {
    numberOfLines,
    isMultiline,
    placeHolder,
    inputValue,
    handelOnChange,
    editable,
    style
  } = props;

  return (
    <TextInput placeholderTextColor={color.BLACK} editable={editable} placeholder={placeHolder} value={inputValue} onChangeText={handelOnChange} multiline={isMultiline} {...props} style={[styles.inputWrapper,style]}
    />
  );
};

RNTextInput.defaultProps={
  editable:true
}

export default RNTextInput;
