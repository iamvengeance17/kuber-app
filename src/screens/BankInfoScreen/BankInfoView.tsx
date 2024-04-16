import React from "react";
import { View } from "react-native";
import RNText from "../../component/RNText";
import styles from "./style";

interface BankInfoProps {
  bank_name: string|any;
  id_bank: string;
  branch_name: string;
  account_type: number;
  bank_branch_address_no1: string;
  bank_branch_address_no2: string;
  city: string;
  id_state: string;
  id_country: number;
  account_no: string;
}

const BankInfoView: React.FC<BankInfoProps> = ({
  bank_name,
  id_bank,
  branch_name,
  account_type,
  bank_branch_address_no1,
  bank_branch_address_no2,
  city,
  id_state,
  id_country,
  account_no,
}) => {
  return (
    <View style={styles.container}>
      <RNText style={styles.title}>Employee Bank Information</RNText>

      <View style={{ gap: 5, marginTop: 18 }}>
        <RNText style={styles.label}>Employee Bank Name</RNText>
        <RNText style={styles.infoField}>{bank_name}</RNText>
      </View>

      <View style={{ gap: 5, marginTop: 15 }}>
        <RNText style={styles.label}>IFSC Code</RNText>
        <RNText style={styles.infoField}>{id_bank}</RNText>
      </View>

      <View style={{ gap: 5, marginTop: 15 }}>
        <RNText style={styles.label}>Bank Branch Address No</RNText>
        <RNText style={styles.infoField}>{bank_branch_address_no1}</RNText>
      </View>

      <View style={{ gap: 5, marginTop: 15 }}>
        <RNText style={styles.label}>Bank Branch Address No2</RNText>
        <RNText style={styles.infoField}>{bank_branch_address_no2}</RNText>
      </View>

      <View style={{ gap: 5, marginTop: 15 }}>
        <RNText style={styles.label}>Branch Name</RNText>
        <RNText style={styles.infoField}>{branch_name}</RNText>
      </View>

      <View style={{ gap: 5, marginTop: 15 }}>
        <RNText style={styles.label}>Employee Account Number</RNText>
        <RNText style={styles.infoField}>{account_no}</RNText>
      </View>

      <View style={{ gap: 5, marginTop: 15 }}>
        <RNText style={styles.label}>City</RNText>
        <RNText style={styles.infoField}>{city}</RNText>
      </View>
    </View>
  );
};

export default BankInfoView;
