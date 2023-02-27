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
    FlatList
} from 'react-native';
import { Colors } from '../../theme/color';
import LinearGradient from 'react-native-linear-gradient';
import Lottie from 'lottie-react-native';
import BasicTopBar from '../../navigations/BasicTopBar';
const { height, width } = Dimensions.get('window');

const MultiGames = props => {
    const navigation = props.navigation;
    const DirectorsRefRBSheet = useRef();

    const data = [
        {
            id: 1,
            game_name: "BASKET BALL",
            country: "Netherlands",
            game_anim: require('../../assets/animation/multigames/basket.json')
        },
        {
            id: 2,
            game_name: "Surya Kumar Yadav",
            country: "India",
            game_anim: require('../../assets/animation/multigames/soccer.json')

        },
        {
            id: 3,
            game_name: "AB de Villiers",
            country: "South Africa",
            game_anim: require('../../assets/animation/multigames/rugby.json')

        },
        {
            id: 4,
            game_name: "Shaheen Shah Afridi",
            country: "Pakistan",
            game_anim: require('../../assets/animation/multigames/tennis.json')

        },
        {
            id: 5,
            game_name: "Babar Azam",
            country: "Pakistan",
            game_anim: require('../../assets/animation/multigames/badminton.json')

        },
        {
            id: 6,
            game_name: "Chris Morris",
            country: "South Africa",
            game_anim: require('../../assets/animation/multigames/ball.json')

        },

    ]


    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={Colors.PRIMARY_2} barStyle="light-content" />
            {/* top nav tab  */}
            <BasicTopBar {...props} basicHeadingTxt={"Sportsdaddy Collection"} />

            <LinearGradient
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0 }}
                colors={[Colors.LIGHT_SKY, Colors.PRIMARY_2]}
                style={{
                    width: '100%',
                    height: '100%',
                    alignSelf: 'center',
                }}>
                <Text style={{ textAlign: 'center', fontSize: 16, fontWeight: '500', color: '#fff', paddingVertical: height * 0.015, backgroundColor: Colors.PRIMARY_3, width: '95%', borderRadius: 8, alignSelf: 'center', marginVertical: height * 0.014 }}>Our Games Zone</Text>
                <View>
                    <View style={{
                        flexDirection: 'row',
                        width: '100%',
                        alignSelf: 'center',
                        justifyContent: 'center'
                    }}>
                        <TouchableOpacity style={styles.game_card}>
                            <View>
                                <Lottie source={require('../../assets/animation/multigames/basket.json')}
                                    autoPlay loop
                                    style={{
                                        height: height * 0.2,
                                        width: height * 0.2,
                                        alignSelf: 'center'
                                    }}
                                />
                                <Text style={styles.game_txt}>BASKET BALL</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.game_card}>
                            <View>
                                <Lottie source={require('../../assets/animation/multigames/soccer.json')}
                                    autoPlay loop
                                    style={{
                                        height: height * 0.2,
                                        width: height * 0.2,
                                        alignSelf: 'center'
                                    }}
                                />
                                <Text style={styles.game_txt}>FOOTBALL</Text>
                            </View>
                        </TouchableOpacity>

                    </View>

                    <View style={{
                        flexDirection: 'row',
                        width: '100%',
                        alignSelf: 'center',
                        justifyContent: 'center'
                    }}>
                        <TouchableOpacity style={styles.game_card}>
                            <View>
                                <Lottie source={require('../../assets/animation/multigames/tennis.json')}
                                    autoPlay loop
                                    style={{
                                        height: height * 0.2,
                                        width: height * 0.2,
                                        alignSelf: 'center'
                                    }}
                                />
                                <Text style={styles.game_txt}>TENNIS</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.game_card}>
                            <View>
                                <Lottie source={require('../../assets/animation/multigames/rugby.json')}
                                    autoPlay loop
                                    style={{
                                        height: height * 0.2,
                                        width: height * 0.2,
                                        alignSelf: 'center'
                                    }}
                                />
                                <Text style={styles.game_txt}>RUGBY</Text>
                            </View>
                        </TouchableOpacity>

                    </View>

                    <View style={{
                        flexDirection: 'row',
                        width: '100%',
                        alignSelf: 'center',
                        justifyContent: 'center'
                    }}>
                        <TouchableOpacity style={styles.game_card}>
                            <View>
                                <Lottie source={require('../../assets/animation/multigames/badminton.json')}
                                    autoPlay loop
                                    style={{
                                        height: height * 0.17,
                                        width: height * 0.17,
                                        alignSelf: 'center'
                                    }}
                                />
                                <Text style={[styles.game_txt, { marginTop: height * 0.03 }]}>BADMINTON</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.game_card}>
                            <View>
                                <Lottie source={require('../../assets/animation/multigames/ball.json')}
                                    autoPlay loop
                                    style={{
                                        height: height * 0.2,
                                        width: height * 0.2,
                                        alignSelf: 'center'
                                    }}
                                />
                                <Text style={styles.game_txt}>CRICKET</Text>
                            </View>
                        </TouchableOpacity>

                    </View>
                </View>
            </LinearGradient>

        </SafeAreaView>
    );
};
export default MultiGames;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        height: '100%'
    },
    game_card: {
        borderRadius: 8,
        backgroundColor: '#fff',
        width: '46%',
        height: height * 0.23,
        margin: height * 0.007,
        justifyContent: 'center'
    },
    game_txt: {
        fontSize: 15,
        color: Colors.PRIMARY_3,
        fontWeight: 'bold',
        textAlign: 'center',
        bottom: height * 0.015,
    }

});