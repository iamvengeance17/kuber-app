import React, { useState } from 'react';
import { FlatList, RefreshControl, SafeAreaView, ScrollView, TouchableOpacity, View } from 'react-native';
import Spinner from '../../component/Loader';
import ErrorHandlerPopup from '../../component/ErrorHandlerPopup';
import styles from './style';
import { stringText } from '../../utils/constants/stringsText';
import RNText from '../../component/RNText';
import imageConstant from '../../utils/constants/imageConstant';
import SearchBar from '../../component/SearchBar';
import { color } from '../../utils/constants/color';
import RNImage from '../../component/RNImage';
import RNButton from '../../component/RNButton';
import { navigationStringText } from '../../utils/constants/navigationStringText';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

export type Props = {
    navigation: any;
    refreshing: boolean;
    otherData: any;
    fetching: boolean;
    errorHandlerVisibility: boolean;
    errorHandlerMessage: string;
    errorHandlerClicked: (
        errorHandlerVisibility: boolean,
        errorHandlerMessage: string
    ) => void;
    onRefresh: () => void,
    employeeList: any;
};

const DashBoardCardView = (props: Props) => {
    let ListviewRef;

    const {
        navigation,
        refreshing,
        fetching,
        errorHandlerVisibility,
        errorHandlerMessage,
        errorHandlerClicked,
        onRefresh,
        otherData,
        employeeList
    } = props;

    const [queryStr, setQueryStr] = useState<string>('');
    const filteredEmployees = employeeList.filter((employee: any) =>
        employee.name.toLowerCase().includes(queryStr.toLowerCase())
    );
    const formatDate = (isoDate: string) => {
        const date = new Date(isoDate);
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Months are 0-based
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    };

    return (
        <>
            <SafeAreaView>
                {/* <ScrollView
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                        />
                    }
                > */}
                <View style={styles.parentContainer}>
                    <SearchBar
                        handelOnChange={(searchStr: string) => {
                            setQueryStr(searchStr);
                        }}
                        value={queryStr}
                        placeHolder="Search Employee"
                    />
                    {queryStr.trim().length > 0 ? (
                        <View style={styles.employeeListView}>
                            <FlatList
                                data={filteredEmployees}
                                persistentScrollbar={true}
                                showsVerticalScrollIndicator={true}
                                keyExtractor={(item) => item.userId.toString()}
                                renderItem={({ item }) => (
                                    <View style={styles.employeeCard}>
                                        <RNButton
                                            ActiveOpacity={0.8}
                                            handleOnPress={() => {
                                                setQueryStr("");
                                                navigation.push(navigationStringText.EmployeeDetails, { empId: item.userId });
                                            }}
                                        >
                                            <RNText style={styles.text}>{item.name}</RNText>
                                        </RNButton>
                                    </View>
                                )}
                            />
                        </View>
                    ) : null}
                    {
                        !fetching &&
                        <ScrollView
                            refreshControl={
                                <RefreshControl
                                    refreshing={refreshing}
                                    onRefresh={onRefresh}
                                />
                            }
                            showsVerticalScrollIndicator={false}
                        >
                            <View style={styles.cardView}>
                                <View style={styles.cardHeadingView}>
                                    <View style={styles.rowDirection}>
                                        <MaterialIcons
                                            name="highlight"
                                            color={color.DARK_BLUE}
                                            size={24}
                                        />
                                        <RNText style={styles.cardHeading}>Today's HighLights</RNText>
                                    </View>
                                    <RNButton ActiveOpacity={0.8} handleOnPress={() => { navigation.navigate(navigationStringText.HIGHLIGHT) }}>
                                        <RNImage source={imageConstant.OpenCard} style={{ height: 24, width: 24 }} resizeMode={'contain'} />
                                    </RNButton>
                                </View>
                                <View style={styles.valueView}>
                                    <RNText style={styles.text}>{`Birthday Count: ${otherData?.todaysHighlights?.todaysBirthDayCount}`} </RNText>
                                    <RNText style={styles.text}>{`Lunch: ${otherData?.todaysHighlights?.lunch}`} </RNText>
                                    <RNText style={styles.text}>{`Dinner: ${otherData?.todaysHighlights?.dinner}`} </RNText>
                                </View>
                            </View>

                            <View style={styles.cardView}>
                                <View style={styles.cardHeadingViewProject}>
                                    <FontAwesome5
                                        name="project-diagram"
                                        color={color.DARK_BLUE}
                                        size={20}
                                    />
                                    <RNText style={styles.cardHeading}>Projects</RNText>
                                </View>
                                <View style={styles.valueView}>
                                    <FlatList
                                        data={otherData?.projectDetails?.projectInfo}
                                        renderItem={({ item }) => (
                                            <RNText style={styles.text}> {`${item}`} </RNText>
                                        )}
                                    />
                                    <RNText style={styles.text}>{`Status: ${otherData?.projectDetails?.resourseStatus}`} </RNText>
                                </View>
                            </View>

                            {otherData?.DRS?.count > 0 &&
                                <View style={styles.cardView}>
                                    <View style={styles.cardHeadingView}>
                                        <View style={styles.rowDirection}>
                                            <MaterialCommunityIcons
                                                name="contacts"
                                                color={color.DARK_BLUE}
                                                size={24}
                                            />
                                            <RNText style={styles.cardHeading}>DRs</RNText>
                                        </View>
                                        <RNButton ActiveOpacity={0.8} handleOnPress={() => { navigation.navigate(navigationStringText.EmployeeTreeDetails) }}>
                                            <RNImage source={imageConstant.OpenCard} style={{ height: 24, width: 24 }} resizeMode={'contain'} />
                                        </RNButton>
                                    </View>
                                    <View style={styles.valueView}>
                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '70%' }}>
                                            <RNText style={[styles.text, styles.redText]}>{`Free: ${otherData?.DRS?.free}`}</RNText>
                                            <RNText style={[styles.text, styles.redText]}>{`Additional: ${otherData?.DRS?.additional}`}</RNText>
                                        </View>
                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '70%' }}>
                                            <RNText style={styles.text}>{`Billable: ${otherData?.DRS?.billable}`}</RNText>
                                            <RNText style={styles.text}>{`Unbillable: ${otherData?.DRS?.nonBillable}`}</RNText>
                                        </View>
                                        <RNText style={styles.text}>{`Total: ${otherData?.DRS?.count}`}</RNText>
                                        <RNText style={styles.touchableText} onPress={() => { navigation.navigate(navigationStringText.DRsOnLeave) }} >{`DRs Leave Details`}</RNText>
                                    </View>
                                </View>
                            }

                            <View style={styles.cardView}>
                                <View style={styles.cardHeadingView}>
                                    <View style={styles.rowDirection}>
                                        <MaterialIcons
                                            name="miscellaneous-services"
                                            color={color.DARK_BLUE}
                                            size={26}
                                        />
                                        <RNText style={styles.cardHeading}>Service Requests</RNText>
                                    </View>
                                    <RNButton ActiveOpacity={0.8} handleOnPress={() => { navigation.navigate(navigationStringText.ServiceRequests) }}>
                                        <RNImage source={imageConstant.OpenCard} style={{ height: 24, width: 24 }} resizeMode={'contain'} />
                                    </RNButton>
                                </View>
                                <View style={styles.valueView}>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '70%' }}>
                                        <RNText style={styles.text}>{`Open: ${otherData?.serviceRequest?.pendingRequest}`}</RNText>
                                        <RNText style={styles.text}>{`Closed: ${otherData?.serviceRequest?.closedRequest}`}</RNText>
                                    </View>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '70%' }}>
                                        <RNText style={styles.text}>{`In Progress: ${otherData?.serviceRequest?.inProgressRequest}`}</RNText>
                                        <RNText style={styles.text}>{`Reopen: ${otherData?.serviceRequest?.reOpenRequest}`}</RNText>
                                    </View>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '70%' }}>
                                        <RNText style={styles.text}>{`Won't Fixed: ${otherData?.serviceRequest?.wontFixedRequest}`}</RNText>
                                        <RNText style={styles.text}>{`Total: ${otherData?.serviceRequest?.totalRequest}`}</RNText>
                                    </View>
                                </View>
                            </View>

                            <View style={styles.cardView}>
                                <View style={styles.cardHeadingView}>
                                    <View style={styles.rowDirection}>
                                        <MaterialIcons
                                            name="important-devices"
                                            color={color.DARK_BLUE}
                                            size={22}
                                        />
                                        <RNText style={styles.cardHeading}>Assets</RNText>
                                    </View>
                                    <RNButton ActiveOpacity={0.8} handleOnPress={() => { navigation.navigate(navigationStringText.AssetDetails) }}>
                                        <RNImage source={imageConstant.OpenCard} style={{ height: 24, width: 24 }} resizeMode={'contain'} />
                                    </RNButton>
                                </View>
                                <View style={styles.valueView}>
                                    <RNText style={styles.text}>{`Asset Id: ${otherData?.laptopDetails?.laptopId}`}</RNText>
                                    <RNText style={styles.text}>{`Brand: ${otherData?.laptopDetails?.Brand}`}</RNText>
                                    <RNText style={styles.text}>{`Assigned On: ${formatDate(otherData?.laptopDetails?.AssignedOn)}`}</RNText>
                                </View>
                            </View>

                            <View style={styles.cardView}>
                                <View style={styles.cardHeadingView}>
                                    <View style={styles.rowDirection}>
                                        <MaterialIcons
                                            name="details"
                                            color={color.DARK_BLUE}
                                            size={26}
                                        />
                                        <RNText style={styles.cardHeading}>Leave Details</RNText>
                                    </View>
                                    <RNButton ActiveOpacity={0.8} handleOnPress={() => { navigation.navigate(navigationStringText.LeavesDetails) }}>
                                        <RNImage source={imageConstant.OpenCard} style={{ height: 24, width: 24 }} resizeMode={'contain'} />
                                    </RNButton>
                                </View>
                                <View style={styles.valueView}>
                                    <RNText style={styles.text}>{`Total Leaves Allocated: ${otherData?.leaveDetails?.totalLeaveAllocated}`}</RNText>
                                    <RNText style={styles.text}>{`Leaves Availed: ${otherData?.leaveDetails?.leavesAvailed}`}</RNText>
                                    <RNText style={styles.text}>{`Leave Balance: ${otherData?.leaveDetails?.leaveBalance}`}</RNText>
                                </View>
                            </View>

                            <View style={styles.cardView}>
                                <View style={styles.cardHeadingView}>

                                    <View style={styles.rowDirection}>
                                        <RNImage source={imageConstant.Color_Holiday} style={{ height: 24, width: 24 }} resizeMode={'contain'} />
                                        <RNText style={styles.cardHeading}>Holiday</RNText>
                                    </View>
                                    <RNButton ActiveOpacity={0.8} handleOnPress={() => { navigation.navigate(navigationStringText.HolidayList) }}>
                                        <RNImage source={imageConstant.OpenCard} style={{ height: 24, width: 24 }} resizeMode={'contain'} />
                                    </RNButton>
                                </View>
                                <View style={styles.valueView}>
                                    <RNText style={styles.text}>{`Upcoming Holidays: ${otherData?.holidayList?.upcomingHoliday}`}</RNText>
                                    <RNText style={styles.text}>{`Total Holidays: ${otherData?.holidayList?.totalHolidays}`}</RNText>
                                </View>
                            </View>

                            <View style={styles.cardView}>
                                <View style={styles.cardHeadingView}>
                                    <View style={styles.rowDirection}>
                                        <MaterialCommunityIcons
                                            name="lightbulb"
                                            color={color.DARK_BLUE}
                                            size={24}
                                        />
                                        <RNText style={styles.cardHeading}>Your Info</RNText>
                                    </View>
                                    <RNButton ActiveOpacity={0.8} handleOnPress={() => { navigation.navigate(navigationStringText.YourInfo) }}>
                                        <RNImage source={imageConstant.OpenCard} style={{ height: 24, width: 24 }} resizeMode={'contain'} />
                                    </RNButton>
                                </View>
                                <View style={styles.valueView}>
                                    <RNText style={styles.text}>{`Name: ${otherData?.basicInfo?.name}`}</RNText>
                                    <RNText style={styles.text}>{`Designation: ${otherData?.basicInfo?.designation}`}</RNText>
                                    <RNText style={styles.text}>{`Employee Id: ${otherData?.basicInfo?.employeeId}`}</RNText>
                                    <RNText style={styles.text}>{`Manager: ${otherData?.basicInfo?.managerName}`}</RNText>
                                </View>
                            </View>
                        </ScrollView>
                    }
                </View>
                {/* </ScrollView> */}
            </SafeAreaView>
            <Spinner animating={fetching} />
            <ErrorHandlerPopup
                visible={errorHandlerVisibility}
                errorHandlerMessage={errorHandlerMessage}
                errorHandlerClicked={errorHandlerClicked}
            />
        </>
    );
};

export default DashBoardCardView;
