import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native";
import RNText from "../../component/RNText";
import { httpGet } from "../../utils/http";
import { stringText } from "../../utils/constants/stringsText";
import styles from "./styles";
import RNActivityIndicator from "../../component/Loader";
import WebView from 'react-native-webview';

export type Props = {
    navigation: any;
    route: any;
};
export type documentType = {
    designation: string;
    email: string;
    employeeId: string;
    employeeName: string;
    imagePath: string;
    phone: string;
    userGoalInfo: string;
    userId: number;
    workStation: string;
};
export interface MonthData {
    id: number;
    start_date: string;
}

const DocumentScreen: React.FC<Props> = ({
    navigation,
    route
}) => {
    const [userId, setUserId] = useState<any>(route?.params?.userId);
    const [document, setDocument] = useState<string | null>(null);
    const [monthTimesheet, setMonthTimesheet] = useState<MonthData[]>([]);
    const [monthID, setMonthId] = useState();
    const [documentContent, setDocumentContent] = useState('');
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
        if (userId) {
            fetchMonth()
        }
    }, []);
    useEffect(() => {
        if (monthID) {
            fetchDocument();
        }
    }, [monthID]);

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
    const fetchMonth = () => {
        setFetching(true);
        httpGet(`/attendance-timesheets?userId=${userId}`)
            .then((response: any) => {
                const timeSheet = JSON.parse(response)?.data;
                if (timeSheet) {
                    setMonthTimesheet(timeSheet);
                    setMonthId(timeSheet[0].id);
                }
                setFetching(false);
            })
            .catch((err) => {
                setFetching(false);
                if (
                    err?.response?.data?.message !== undefined &&
                    err?.response?.data?.message !== null &&
                    err?.response?.data?.message !== ''
                ) {
                    errorHandlerClicked(true, err?.response?.data?.message);
                } else {
                    errorHandlerClicked(
                        true,
                        `${stringText.SomethingWentwrong}`
                    );
                }
            });
    };
    const fetchDocument = () => {
        setFetching(true);
        httpGet(`/api1/Managerview?userId=${userId}&tID=${monthID}`)
            .then((response: any) => {
                const Document = JSON.parse(response)?.data;
                setDocument(Document?.userDetails?.userGoalInfo);
                console.log(Document?.userDetails?.userGoalInfo, "]]]]]]]]]]]]]]]]]]]]]]");
                setFetching(false);
            })
            .catch((err: any) => {
                setFetching(false);
                errorHandlerClicked(true, err?.response?.data?.message || stringText.SomethingWentwrong);
            });
    };

    useEffect(() => {
        const fetchGoogleDocContent = async () => {
            try {
                // Make a request to the Google Docs API to fetch the content of the document
                const response = await fetch(`${document}`);
                console.log();
                
                const data = await response.json();

                // Extract the content from the response
                const content = data.body.content.map((chunk: any) => chunk.paragraph.elements.map((element: any) => element.textRun.content)).join('\n');

                // Set the document content state
                setDocumentContent(content);
            } catch (error) {
                console.error('Error fetching Google Doc content:', error);
            }
        };

        fetchGoogleDocContent();
    }, []);

    return (
        <SafeAreaView style={{ flex: 1 }}>
            {
                document &&
                !fetching &&
                <WebView
                    source={{ uri: `${document}` }}
                    style={{ flex: 1 }}
                />
                // <WebView
                //         scalesPageToFit={true}
                //         bounces={false}
                //         javaScriptEnabled
                //         style={{flex:1}}
                //         source={{
                //             html: `
                //       <!DOCTYPE html>
                //       <html>
                //         <head></head>
                //         <body>
                //           <div id="baseDiv">${document}</div>
                //         </body>
                //       </html>
                // `,
                //         }}
                //         automaticallyAdjustContentInsets={false}
                //     />
                // <WebView
                //     source={{ html: `
                //     <iframe 
                //         width="100%" 
                //         height="50%" 
                //         src="${document}" 
                //         frameborder="0" 
                //         allowfullscreen>
                //     </iframe>
                //     ` }}
                //     style={{ marginTop: 20, flex:1 }}
                // />
                // <WebView
                //     source={{ html: documentContent }} // Render the fetched content in WebView
                //     style={{ marginTop: 20, flex: 1 }}
                // />
            }
            <RNActivityIndicator animating={fetching} />
        </SafeAreaView>

    );
};

export default DocumentScreen;
