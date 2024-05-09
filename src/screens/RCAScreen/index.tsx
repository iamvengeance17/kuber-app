import React, { useEffect, useState } from "react";
import { FlatList, SafeAreaView, View } from "react-native";
import RNText from "../../component/RNText";
import { httpGet } from "../../utils/http";
import { stringText } from "../../utils/constants/stringsText";
import RCAListCard from "./RcaCard";

export type Props = {
    navigation: any;
};

export type rcaType = {
    created_at: string;
    subject: string;
    manager_name: string;
    project_name: string;
    body: string;
};

const RCAScreen = () => {
    const [userId, setUserId] = useState<any>();
    const [rca, setRca] = useState<rcaType[]>([]);
    const [fetching, setFetching] = useState<boolean>(false);
    const [errorHandlerMessage, setErrorHandlerMessage] = useState<string>('');
    const [errorHandlerVisibility, setErrorHandlerVisibility] = useState<boolean>(false);

    const errorHandlerClicked = (
        visibility: boolean,
        message: string
    ) => {
        setErrorHandlerVisibility(visibility);
        setErrorHandlerMessage(message);
    };

    useEffect(() => {
        fetchUserId();
    }, []);

    useEffect(() => {
        if (userId) {
            fetchRca();
        }
    }, [userId]);

    const fetchUserId = () => {
        setFetching(true);
        httpGet(`/users/user-info`)
            .then((response: any) => {
                const user = JSON.parse(response)?.data;
                if (user) {
                    setUserId(user?.id);
                }
                setFetching(false);
            })
            .catch((err) => {
                setFetching(false);
                errorHandlerClicked(true, err?.response?.data?.message || stringText.SomethingWentwrong);
            });
    };

    const fetchRca = () => {
        setFetching(true);
        httpGet(`/rca?userId=${userId}`)
            .then((response: any) => {
                const Rca = JSON.parse(response)?.data;
                if (Rca) {
                    setRca(Rca);
                }
                setFetching(false);
            })
            .catch((err) => {
                setFetching(false);
                errorHandlerClicked(true, err?.response?.data?.message || stringText.SomethingWentwrong);
            });
    };

    const renderRCAItem = ({ item }: { item: rcaType }) => (
        <RCAListCard
            created_at={item.created_at}
            subject={item.subject}
            manager_name={item.manager_name}
            project_name={item.project_name}
            body={item.body}
        />
    );

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <FlatList
                data={rca}
                renderItem={renderRCAItem}
                keyExtractor={(item, index) => index.toString()}
                refreshing={fetching}
                onRefresh={fetchRca}
            />
        </SafeAreaView>

    );
};

export default RCAScreen;
