import React, { useRef, useEffect, useState } from 'react';
import {
    View,
    SafeAreaView,
    StyleSheet,
    StatusBar,
    TouchableOpacity,
    Dimensions,
    Animated,
} from 'react-native';
import { Colors } from '../theme/color';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';
const { height, width } = Dimensions.get('window');

const Toptab = props => {
    const navigation = props.navigation;

    const fadeAnimate = useRef(new Animated.Value(0)).current
    useEffect(() => {
        Animated.timing(
            fadeAnimate,
            {
                toValue: 1,
                duration: 2000,
                useNativeDriver: true
            }
        ).start();
    })


    const LeftAnimate = new Animated.ValueXY({ x: -220, y: 200 })

    useEffect(() => {
        Animated.timing(
            LeftAnimate,
            {
                toValue: { x: 2, y: 4 },
                duration: 800,
                useNativeDriver: true
            }
        ).start();
    })


    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={Colors.PRIMARY_2} barStyle="light-content" />
            {/* top nav tab  */}
            <View
                style={styles.searchbg}>
                <Animated.Image
                    style={{
                        width: height * 0.09,
                        height: height * 0.082,
                        // marginTop: 2,
                        resizeMode: 'contain',
                        opacity: fadeAnimate
                    }}
                    source={require('../assets/images/logo.png')}
                />
                <View style={{
                    marginTop: height * 0.025,
                    flexDirection: 'row',
                }}>
                    <TouchableOpacity >
                        <Feather
                            name='search'
                            size={26}
                            color={
                                Colors.LIGHT_SKY}
                            style={{
                                paddingHorizontal: width * 0.024
                            }}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=> navigation.navigate('Notifications')}>
                        <MaterialCommunityIcons
                            name='bell'
                            size={23}
                            color={
                                Colors.LIGHT_SKY}
                            style={{
                                paddingHorizontal: width * 0.024
                            }}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        // onPress={() => navigation.navigate('MultiGames')}
                        >
                        <Feather
                            name='more-vertical'
                            size={27}
                            color={
                                Colors.LIGHT_SKY}
                            style={{
                            }}
                        />
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};
export default Toptab;
const styles = StyleSheet.create({
    container: {
        // flex: 1,
        backgroundColor: Colors.LIGHT_SKY,
    },
    searchbg: {
        backgroundColor: Colors.PRIMARY_2,
        height: height * 0.1,
        paddingTop: height * 0.0145,
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 18
    },
});