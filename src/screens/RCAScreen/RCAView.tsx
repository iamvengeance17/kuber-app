import React, { useEffect, useState } from 'react';
import RenderHTML from 'react-native-render-html';
import {
    View,
    Modal,
    TouchableWithoutFeedback,
    useWindowDimensions,
    TouchableOpacity
} from 'react-native';
import { color } from '../../utils/constants/color';
import { ScrollView } from 'react-native-gesture-handler';
import styles from './styles';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface Props {
    isVisible: boolean;
    onConfirm: () => void;
    body: string;
    subject: string;
}

const HTMLViewRCA: React.FC<Props> = ({
    body,
    isVisible,
    subject,
    onConfirm
}) => {
    const toggleModal = () => {
        onConfirm();
    };
    const { width } = useWindowDimensions();
    const htmlHeading = `<div><h3>skjbxwjkbxnjkxnkjsjcbdxdfsdwedef</h3></div>`;
    const modifiedHTML = body;
    return (
        <Modal transparent={true} visible={isVisible}>
            <TouchableWithoutFeedback onPress={toggleModal}>
                <View
                    style={styles.rcaViewMainContainer}
                >
                    <TouchableWithoutFeedback onPress={() => { }}>
                        <View
                            style={styles.rcaViewInnerContainer}
                        >
                            <ScrollView style={styles.scrollContainer}>
                                <View>
                                    <View style={styles.subjectConatiner}>
                                        <RenderHTML
                                            contentWidth={width}
                                            source={{ html: htmlHeading }}
                                            tagsStyles={{
                                                h3: {
                                                    color: color.BLACK,
                                                    textAlign: 'center'
                                                },
                                                p: { color: color.BLACK },
                                                ul: { color: color.BLACK },
                                                body: { padding: 10, width: '96%' },
                                                td: { color: color.BLACK },
                                                strong: { color: color.BLACK },
                                                li: { color: color.BLACK },
                                            }}
                                        />
                                    </View>
                                    <TouchableOpacity
                                        onPress={toggleModal}
                                        style={styles.crossBtn}
                                    >
                                        <Ionicons name="close-outline" size={28} color="black" />
                                    </TouchableOpacity>
                                </View>
                                <RenderHTML
                                    contentWidth={width}
                                    source={{ html: modifiedHTML }}
                                    tagsStyles={{
                                        h3: {
                                            color: color.BLACK,
                                            textAlign: 'center'
                                        },
                                        p: { color: color.BLACK },
                                        ul: { color: color.BLACK },
                                        body: { padding: 10, width: '96%' },
                                        td: { color: color.BLACK },
                                        strong: { color: color.BLACK },
                                        li: { color: color.BLACK },
                                    }}
                                />
                            </ScrollView>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};
export default HTMLViewRCA;
