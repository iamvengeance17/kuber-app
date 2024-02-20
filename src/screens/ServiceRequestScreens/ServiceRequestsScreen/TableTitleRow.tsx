import { DataTable } from "react-native-paper";
import RNText from "../../../component/RNText";
import styles from "./styles";

const TableRow: React.FC<{ title: string }> = ({ title }) => {
    return (
        <DataTable.Title style={styles.tableTitleWrapper}>
            <RNText style={styles.tableTitleText}>{title}</RNText>
        </DataTable.Title>
    );
};
export default TableRow