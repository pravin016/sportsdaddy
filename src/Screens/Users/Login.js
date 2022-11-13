import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  SafeAreaView,
  StyleSheet,
  StatusBar,
  Animated,
  TextInput,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import { Colors } from '../../theme/color';
import { Dropdown } from 'react-native-element-dropdown';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

const Login = props => {
  const navigation = props.navigation;
  const [value, setValue] = useState("");

  const LeftAnimate = new Animated.ValueXY({ x: -220, y: 200 })
  const RightAnimate = new Animated.ValueXY({ x: -220, y: 200 })
  const fadeAnimate = useRef(new Animated.Value(0)).current


  useEffect(() => {
    Animated.timing(
      LeftAnimate,
      {
        toValue: { x: 0, y: 0 },
        duration: 1000,
        useNativeDriver: true
      }
    ).start();

    Animated.timing(
      RightAnimate,
      {
        toValue: { x: 10, y: 30 },
        duration: 1000,
        useNativeDriver: true
      }
    ).start();
    Animated.timing(
      fadeAnimate,
      {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true
      }
    ).start();
  })


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={Colors.PRIMARY_2} barStyle="dark-content" />
      <LinearGradient
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 0 }}
        colors={[Colors.LIGHT_SKY, Colors.PRIMARY_2]}
        style={{
          width: '100%',
          height: '100%',
          alignSelf: 'center',
          paddingVertical: height * 0.02,
          marginBottom: height * 0.015,
          paddingHorizontal: width * 0.04
        }}>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}>
            <MaterialIcons
              name='keyboard-backspace'
              size={23}
              color={"#000"}
              style={{
                padding: width * 0.03,
                paddingBottom: height * 0.03
              }}
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{}}>

          <Animated.View style={{
            flexDirection: 'row',
            marginHorizontal: width * 0.026,
            // opacity: fadeAnimate
          }}>
            <TouchableOpacity
              style={{
                borderColor: Colors.PRIMARY_2,
                borderRadius: 30,
                borderWidth: 2,
                padding: 10,
                elevation: 10,
                backgroundColor: Colors.LIGHT_SKY,
                width: width * 0.25,
                margin: width * 0.005
              }}>
              <Text
                style={{
                  color: Colors.PRIMARY_2,
                  fontSize: 15,
                  fontWeight: 'bold',
                  textAlign: 'center'
                }}>Login</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                borderColor: Colors.MUTE_ICON,
                borderRadius: 30,
                borderWidth: 1.5,
                padding: 10,
                elevation: 10,
                backgroundColor: Colors.LIGHT_SKY,
                width: width * 0.25,
                margin: width * 0.005
              }}
              onPress={() => navigation.navigate('Registration')}>
              <Text
                style={{
                  color: Colors.MUTE_ICON,
                  fontSize: 15,
                  fontWeight: 'bold',
                  textAlign: 'center'
                }}>Sign up</Text>
            </TouchableOpacity>
          </Animated.View>

          <Animated.View style={{
            marginHorizontal: width * 0.026,
            marginTop: height * 0.025,
            transform: [
              { translateX: LeftAnimate.x },
            ]
          }}>
            <View
              style={{
                height: height * 0.14,
                width: height * 0.14,
                backgroundColor: 'black',
                borderRadius: 80,
                marginTop: height * 0.14,
                padding: 10
              }}>
              <Image
                source={require('../../assets/images/logo.png')}
                style={{
                  height: height * 0.11,
                  width: height * 0.11,
                  resizeMode: 'contain',
                  alignSelf: 'center',

                }}
              />
            </View>

            <Text style={{
              color: Colors.LIGHT_SKY,
              fontWeight: 'bold',
              fontSize: 27,
              marginTop: height * 0.02
            }}><Text style={{ color: Colors.PRIMARY_2 }}>H</Text>ey! Buddy</Text>
            <Text style={{
              color: Colors.PRIMARY_2,
              fontSize: 16,
              marginTop: height * 0.005,
              fontWeight: '500',
            }}>Login to Continue</Text>

            <View style={styles.textinput_view}>
              <View
                style={{
                  backgroundColor: Colors.PRIMARY_2,
                  height: '100%',
                  width: width * 0.15,
                  borderTopLeftRadius: 8,
                  borderBottomLeftRadius: 8,
                  alignSelf: 'center',
                  justifyContent: 'center'
                }}>
                <Feather
                  name='phone'
                  size={21}
                  color={Colors.LIGHT_SKY}
                  style={{
                    textAlign: 'center',
                  }}
                />
              </View>
              <TextInput
                style={styles.textinput}
                placeholder="Mobile Number"
                placeholderTextColor="gray"
                keyboardType='phone-pad'
                maxLength={10}
              //   onChangeText={Login => setLogin(Login)}
              />
            </View>
            <TouchableOpacity
              style={styles.primary_button}
              onPress={() => navigation.navigate('Otp')}>
              <Text style={styles.primary_btn_text}>Login</Text>
            </TouchableOpacity>
          </Animated.View>

        </ScrollView>
      </LinearGradient>


    </SafeAreaView >
  );
  // }
};
export default Login;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.LIGHT_SKY,
  },
  textinput: {
    color: 'black',
    fontWeight: '500',
    fontSize: 13,
    marginLeft: width * 0.017,
  },
  textinput_view: {
    flexDirection: "row",
    borderRadius: 8,
    backgroundColor: '#fff',
    marginVertical: height * 0.0055,
    width: '100%',
    height: height * 0.085,
    elevation: 10,
    marginTop: height * 0.04,
  },
  main_text: {
    fontFamily: 'Poppins',
    fontWeight: '600',
    fontSize: 24,
    color: Colors.MAIN_TEXT,
  },
  login_section: {
    width: '92%',
    backgroundColor: Colors.PRIMARY_2,
    borderRadius: 10,
    paddingVertical: height * 0.05,
    alignSelf: 'center',
    marginTop: height * 0.03,

  },
  placeholderStyle: { color: 'gray' },
  selectedTextStyle: { color: 'gray' },
  inputSearchStyle: { color: 'gray' },
  primary_button: {
    width: '100%',
    backgroundColor: Colors.PRIMARY_2,
    alignSelf: 'center',
    borderRadius: 8,
    height: height * 0.068,
    justifyContent: 'center',
    marginTop: height * 0.03,
    elevation: 10,
    marginBottom: 20
  },
  primary_btn_text: {
    textAlign: 'center',
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.8
  },
});
