import React, { useEffect, useState } from 'react';
import RenderHTML from 'react-native-render-html';
import {
    View,
    Modal,
    TouchableWithoutFeedback,
    useWindowDimensions
} from 'react-native';
import { color } from '../../utils/constants/color';
import { ScrollView } from 'react-native-gesture-handler';

interface Props {
    isVisible: boolean;
    onConfirm: () => void;
    body: string;
    subject: string;
}

const HTMLViewIDSR: React.FC<Props> = ({
    body,
    isVisible,
    subject,
    onConfirm
}) => {
    const toggleModal = () => {
        onConfirm();
    };
    const { width } = useWindowDimensions();
    const htmlHeading = `<div><h3>${subject}</h3></div>`;
    const modifiedHTML = htmlHeading + body;

    return (
        <Modal
            onRequestClose={() => {
                toggleModal();
            }}
            transparent={true}
            visible={isVisible}
        >
            <TouchableWithoutFeedback onPress={toggleModal}>
                <View
                    style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                        backgroundColor: 'rgba(255, 255, 255, 0.4)'
                    }}
                >
                    <TouchableWithoutFeedback onPress={() => {}}>
                        <View
                            style={{
                                height: '90%',
                                width: '85%',
                                alignSelf: 'center',
                                marginVertical: '5%',
                                justifyContent: 'center',
                                alignItems: 'center',
                                backgroundColor: color.WHITE,
                                borderWidth: 2,
                                borderColor: color.ACCENT_BLUE,
                                borderRadius: 10,
                                paddingTop: 4,
                                paddingHorizontal: 6,
                                paddingBottom: 8
                            }}
                        >
                            <ScrollView>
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
                                        li: { color: color.BLACK }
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
export default HTMLViewIDSR;
