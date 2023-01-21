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
    FlatList,
    Button
} from 'react-native';
import { Colors } from '../theme/color';
import RBSheet from "react-native-raw-bottom-sheet";
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
const { height, width } = Dimensions.get('window');

const QuizQuestion = props => {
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
                    borderBottomColor: Colors.PRIMARY_1,
                    borderBottomWidth: 0.7,
                    paddingVertical: height * 0.02,
                    backgroundColor: Colors.PRIMARY_2
                }}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={{
                        justifyContent: 'center'
                    }}
                >
                    <MaterialIcons
                        name='keyboard-backspace'
                        size={28}
                        color={Colors.LIGHT_SKY}
                    />
                </TouchableOpacity>
                <View style={{ justifyContent: 'center' }}>
                    <Text style={{
                        color: Colors.LIGHT_SKY,
                        fontSize: 18,
                        fontWeight: '400',
                        left: width * 0.05,
                    }}>Quiz</Text>
                </View>

            </View>

            <LinearGradient
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0 }}
                colors={[Colors.LIGHT_SKY, Colors.PRIMARY_2]}
                style={{
                    width: '100%',
                    height: '100%',
                    alignSelf: 'center',
                    paddingBottom: height * 0.03,
                }}>

                <View style={{ paddingHorizontal: '3%', marginTop: height * 0.08 }}>
                    <Text style={styles.title}>The first official international match of cricket was held in 1844 between...</Text>
                    <View style={{ marginTop: height * 0.03 }}>
                        <TouchableOpacity style={styles.quiz_opt}>
                            <Text style={styles.quiz_opt_text}>England & Australia</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.quiz_opt}>
                            <Text style={styles.quiz_opt_text}>India & Pakistan</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.quiz_opt}>
                            <Text style={styles.quiz_opt_text}>USA & Canada</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.quiz_opt}>
                            <Text style={styles.quiz_opt_text}>England & India</Text>
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity style={styles.quiz_btn}>
                        <Text style={styles.quiz_btn_text}>Next</Text>
                    </TouchableOpacity>
                </View>

            </LinearGradient>
        </SafeAreaView>
    );
};
export default QuizQuestion;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.LIGHT_SKY,
        height: '100%'
    },
    title: { color: 'black', fontWeight: '500', fontSize: 18, },
    quiz_opt: {
        height: height * 0.065, width: '100%', backgroundColor: Colors.PRIMARY_2,
        borderRadius: 10, justifyContent: 'center', marginTop: height * 0.02
    },
    quiz_opt_text: { color: '#fff', fontSize: 15, paddingLeft: height * 0.022, fontWeight: '500' },
    quiz_card: { marginTop: height * 0.015, backgroundColor: '#fff' },
    quiz_btn: {
        height: height * 0.065, width: '40%', backgroundColor: Colors.PRIMARY_1,
        borderRadius: 10, justifyContent: 'center', alignSelf: 'center', marginTop: height * 0.08
    },
    quiz_btn_text: {
        color: '#fff', fontSize: 15, fontWeight: '500', textAlign: 'center'
    }
});