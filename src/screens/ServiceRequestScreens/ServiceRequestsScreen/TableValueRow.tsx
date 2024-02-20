import { DataTable } from "react-native-paper";
import RNText from "../../../component/RNText";
import styles from "./styles";

const TableValueRow: React.FC<{ title: string }> = ({ title }) => {
    return (
        <DataTable.Cell style={styles.tableValueTextWrapper}>
            <RNText style={styles.tableValueText}>{title}</RNText>
        </DataTable.Cell>
    );
};

export default TableValueRow