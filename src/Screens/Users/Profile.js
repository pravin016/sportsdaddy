import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
    View,
    Text,
    SafeAreaView,
    StyleSheet,
    StatusBar,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { Colors } from '../../theme/color';
import LinearGradient from 'react-native-linear-gradient';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
// import { Avatar } from 'react-native-elements';
const { height, width } = Dimensions.get('window');

const Profile = props => {
    const navigation = props.navigation;
    const DirectorsRefRBSheet = useRef();
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={Colors.PRIMARY_2} barStyle="light-content" />
            {/* top nav tab  */}
            <View
                style={{
                    flexDirection: 'row',
                    paddingHorizontal: '4%',
                    // paddingVertical: height * 0.02,
                    // backgroundColor: Colors.PRIMARY_2,
                    height: height * 0.067,
                    justifyContent: 'space-between'
                }}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={{ justifyContent: 'center' }}
                >
                    <MaterialIcons
                        name='keyboard-backspace'
                        size={30}
                        color={Colors.PRIMARY_2}
                    />
                </TouchableOpacity>
                <Text style={{
                    color: Colors.PRIMARY_2,
                    fontSize: 18,
                    fontWeight: '500',
                    // left: width * 0.05,
                    alignSelf: 'center'
                }}>Profile</Text>
                <TouchableOpacity
                    style={{ justifyContent: 'center' }}
                    onPress={() => navigation.navigate('Notifications')}>
                    <MaterialCommunityIcons
                        name='bell'
                        size={26}
                        color={Colors.PRIMARY_2}
                    />
                </TouchableOpacity>
            </View>
            <View style={{

            }}>
                <LinearGradient
                    start={{ x: 0, y: 1 }}
                    end={{ x: 1, y: 0 }}
                    colors={[Colors.LIGHT_SKY, Colors.PRIMARY_2]}
                    style={{
                        width: '97%',
                        height: '55%',
                        alignSelf: 'center',
                        // paddingVertical: height * 0.01,
                        // paddingBottom: height * 0.085,
                        borderRadius: 15,
                        // marginTop: height
                    }}>

                    <View style={{
                        justifyContent: 'center',
                        flex: 1,
                        alignSelf: 'center'
                    }}>
                        <EvilIcons
                            name='user'
                            size={150}
                            color={
                                Colors.LIGHT_SKY}
                        />
                        <Text style={{
                            fontSize: 22,
                            color: Colors.PRIMARY_2,
                            textAlign: 'center',
                            paddingTop: height * 0.01
                        }}>Hello <Text
                            style={{
                                fontWeight: '500', color: '#fff'
                            }}>Buddy</Text></Text>
                    </View>
                </LinearGradient>
            </View>

        </SafeAreaView>
    );
};
export default Profile;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    more_sections: {
        backgroundColor: Colors.LIGHT_SKY,
        flexDirection: 'row',
        height: height * 0.075,
        paddingHorizontal: width * 0.03,
        marginVertical: height * 0.0009
    },
    more_text: {
        color: '#000',
        fontSize: 15,
        alignSelf: 'center',
        paddingHorizontal: '3%'
    },

    options_icon: {
        alignSelf: 'center',
        marginRight: width * 0.035
    }
});