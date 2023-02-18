import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
    View,
    Text,
    Image,
    SafeAreaView,
    StyleSheet,
    ScrollView,
    StatusBar,
    TouchableOpacity,
    Dimensions,
    useWindowDimensions
} from 'react-native';
import { Colors } from '../../theme/color';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
const { height, width } = Dimensions.get('window');
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import Home from './featured/Home';
import Toptab from '../../navigations/Toptab';


const Live = (props) => {
    return (
        <ScrollView style={{ backgroundColor: Colors.LIGHT_SKY, flex: 1 }}>
            <View style={{ marginTop: height * 0.15 }}>
                <Image
                    source={require('../../assets/images/nomatch.png')}
                    style={{
                        height: height * 0.18,
                        width: height * 0.18,
                        resizeMode: 'contain',
                        alignSelf: 'center',
                        marginVertical: height * 0.04,
                    }}
                />
                <Text style={{ color: '#000000', fontWeight: '500', fontSize: 16, textAlign: 'center', letterSpacing: 0.5 }}>No Live Matches</Text>
            </View>
        </ScrollView>
    )
};

const renderScene = SceneMap({
    // first: Home,
    first: () => <Home {...props}  />,
    second: Live,
});

const Dashboard = props => {
    const navigation = props.navigation;
    const layout = useWindowDimensions();

    const [index, setIndex] = useState(0);
    const [routes] = useState([
        { key: 'first', title: 'Home', },
        { key: 'second', title: 'Live' },
    ]);
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={Colors.PRIMARY_2} barStyle="light-content" />
            {/* top nav tab  */}
            <Toptab {...props} />

            <TabView
                indicatorStyle={{ backgroundColor: Colors.PRIMARY_1, }}
                style={{ fontSize: 12 }}
                navigationState={{ index, routes }}
                renderScene={renderScene}
                onIndexChange={setIndex}
                initialLayout={{ width: layout.width }}
                renderTabBar={props => <TabBar {...props} style={{ backgroundColor: Colors.PRIMARY_2, fontSize: 10, opacity: 0.9 }} />}
            />
        </SafeAreaView>
    );
};
export default Dashboard;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.LIGHT_SKY,
        height: '100%'
    },
    options_icon: {
        alignSelf: 'center',
        marginRight: width * 0.035
    },
    section: {
        backgroundColor: '#fff',
        width: '100%',
        padding: height * 0.022,
        marginVertical: height * 0.0012,
        paddingHorizontal: width * 0.04,
        flexDirection: 'row'
    },
    sub_title: { fontSize: 14, color: 'black' },
    from_date: { fontSize: 13, color: 'gray' },
    date: {
        fontSize: 13, color: 'black',
        paddingHorizontal: width * 0.04,
        padding: height * 0.011, fontWeight: '500'
    },
    left_text: {
        fontSize: 13,
        color: 'gray'
    },
    right_text: {
        fontSize: 13,
        color: '#000000'
    }

});