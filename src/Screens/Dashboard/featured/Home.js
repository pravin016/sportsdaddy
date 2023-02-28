import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Linking,
  StatusBar,
  TouchableOpacity,
  Dimensions,
  Animated,
  Modal,
  TextInput,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { Colors } from '../../../theme/color';
import LinearGradient from 'react-native-linear-gradient';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import BottomTab from '../../../navigations/BottomTab';
import Toptab from '../../../navigations/Toptab';
import { Dropdown } from 'react-native-element-dropdown';

import Lottie from 'lottie-react-native';
const { height, width } = Dimensions.get('window');


const Data = [
  {
    label: 'Basket ball',
    value: 1
  },
  {
    label: 'Tennis',
    value: 2
  },
  {
    label: 'Cricket',
    value: 3
  },
  {
    label: 'Football',
    value: 4
  },
  {
    label: 'Badminton',
    value: 5
  },
  {
    label: 'Rugby',
    value: 6
  },
  {
    label: 'Soccer',
    value: 6
  }
]
const Home = props => {
  const navigation = props.navigation;
  const [enquiryModal, setEnquiryModal] = useState(false);
  const [interestType, setInterestType] = useState("");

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

  // video 
  const handlePress = useCallback(async () => {
    await Linking.openURL("https://www.youtube.com/watch?v=nqgP37hJFzs");
  }, []);

  // context 
  const handlePressContent = useCallback(async () => {
    await Linking.openURL("https://www.hindustantimes.com/cricket/babar-azam-equals-virat-kohli-rohit-sharma-s-spectacular-t20i-records-with-incredible-match-winning-79-vs-new-zealand-101665222602208.html");
  }, []);

  // useEffect(() => {
  //   setTimeout(() =>
  //     setEnquiryModal(true), 3500);
  // });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={Colors.PRIMARY_2} barStyle="light-content" />
      {/* top nav tab  */}
      <Toptab {...props} />

      <TouchableOpacity
        onPress={() => navigation.navigate('PlusDashboard')}
        style={styles.premiumbtn}>
        <Lottie source={require('../../../assets/animation/premium2.json')}
          autoPlay loop
          style={{
            height: 40,
            width: 40
          }}
        />
        <Text style={{
          alignSelf: 'center',
          color: '#fff',
          fontSize: 14,
        }}>Click to{" "}</Text>
        <Text style={{
          alignSelf: 'center',
          color: '#fff',
          fontSize: 16,
          fontWeight: '500'
        }}>Sportsdaddy Plus</Text>
        <Lottie source={require('../../../assets/animation/premium2.json')}
          autoPlay loop
          style={{
            height: 40,
            width: 40
          }}
        />
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false} style={{}}>

        <View style={{
          // marginHorizontal: width * 0.026,
          marginTop: height * 0.01,
          paddingHorizontal: width * 0.02
        }}>
          {/* live match score  */}
          <ScrollView
            horizontal={true}>
            <ImageBackground source={require('../../../assets/images/bgimg.png')}
              resizeMode="cover"
              style={{
                alignSelf: 'center',
                padding: width * 0.03,
                paddingVertical: height * 0.02,
                marginBottom: height * 0.01,
                margin: 2
              }}
              imageStyle={{ borderRadius: 25 }}>
              <TouchableOpacity onPress={() => navigation.navigate('LiveMatches')}
              >
                {/* <LinearGradient
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 2 }}
                colors={[Colors.PRIMARY_2, '#fff']}
                style={{
                  width: '99%',
                  borderRadius: 25,
                  alignSelf: 'center',
                  padding: width * 0.03,
                  paddingVertical: height * 0.02,
                  marginBottom: height * 0.015,
                }}> */}
                <View>
                  <View style={{
                    flexDirection: 'row',
                    height: height * 0.06,
                    borderTopLeftRadius: 8,
                    borderTopEndRadius: 8,
                    justifyContent: 'space-between',
                    padding: 10
                  }}>
                    <Text
                      style={styles.live_heading}>
                      Live Match
                    </Text>
                    <MaterialCommunityIcons
                      name='bell'
                      size={20}
                      color={'#fff'}
                    />
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      height: height * 0.1,
                      borderTopColor: '#CBC3E3',
                      borderTopWidth: 1,
                      justifyContent: 'space-between',
                      padding: 30
                    }}
                  >
                    <View style={{ flexDirection: 'row' }}>
                      <Image
                        style={{
                          width: width * 0.12,
                          height: height * 0.065,
                          alignSelf: 'center',
                          marginVertical: height * 0.01,
                          marginVertical: height * 0.01,
                        }}
                        source={require('../../../assets/icons/flag1.png')}
                      />
                      <View
                        style={{
                          left: 10,
                          bottom: 7
                        }}>

                        <Text style={{
                          color: '#fff',
                          width: width * 0.25,
                          fontSize: 13,
                          fontWeight: '500',
                        }}>IND</Text>
                        <Text style={{
                          fontSize: 12,
                          color: '#fff'
                        }}>45-0 (7)</Text>
                      </View>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                      <View
                        style={{
                          bottom: 7,
                          left: width * 0.11
                        }}>

                        <Text style={{
                          color: '#fff',
                          width: width * 0.25,
                          fontSize: 13,
                          fontWeight: '500',
                        }}>PAK</Text>
                        <Text style={{
                          fontSize: 12,
                          color: 'yellow'
                        }}>...</Text>
                      </View>
                      <Image
                        style={{
                          width: width * 0.12,
                          height: height * 0.065,
                          alignSelf: 'center',
                          marginVertical: height * 0.01,
                          marginVertical: height * 0.01,
                        }}
                        source={require('../../../assets/icons/flag2.png')}
                      />

                    </View>
                  </View>
                  <View style={{
                    borderTopColor: '#CBC3E3',
                    borderTopWidth: 1,
                    padding: 8,
                    borderBottomLeftRadius: 8,
                    borderBottomEndRadius: 8
                  }}>
                    <Text
                      style={{
                        color: '#fff',
                        fontSize: 14,
                      }}>India opt to bat
                    </Text>
                  </View>
                </View>
                {/* </LinearGradient> */}
              </TouchableOpacity>
            </ImageBackground>

            <ImageBackground source={require('../../../assets/images/bgimg.png')}
              resizeMode="cover"
              style={{
                alignSelf: 'center',
                padding: width * 0.03,
                paddingVertical: height * 0.02,
                marginBottom: height * 0.01,
                margin: 2
              }}
              imageStyle={{ borderRadius: 25 }}>
              <TouchableOpacity onPress={() => navigation.navigate('PastMatches')}>
                {/* <LinearGradient
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 2 }}
                colors={[Colors.PRIMARY_2, '#fff']}
                style={{
                  width: '98%',
                  elevation: 10,
                  borderRadius: 25,
                  alignSelf: 'center',
                  padding: width * 0.03,
                  paddingVertical: height * 0.02,
                  marginBottom: height * 0.015
                }}> */}
                <View>
                  <View style={{
                    flexDirection: 'row',
                    height: height * 0.06,
                    borderTopLeftRadius: 8,
                    borderTopEndRadius: 8,
                    justifyContent: 'space-between',
                    padding: 10
                  }}>
                    <Text
                      style={styles.live_heading}>
                      2 days ago Match
                    </Text>
                    <MaterialCommunityIcons
                      name='bell'
                      size={20}
                      color={'#fff'}
                    />
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      height: height * 0.1,
                      borderTopColor: '#CBC3E3',
                      borderTopWidth: 1,
                      justifyContent: 'space-between',
                      padding: 27
                    }}
                  >
                    <View style={{ flexDirection: 'row' }}>
                      <Image
                        style={{
                          width: width * 0.12,
                          height: height * 0.065,
                          alignSelf: 'center',
                          marginVertical: height * 0.01,
                          marginVertical: height * 0.01,
                        }}
                        source={require('../../../assets/icons/flag1.png')}
                      />
                      <View
                        style={{
                          left: 10,
                          bottom: 7
                        }}>

                        <Text style={{
                          color: '#fff',
                          width: width * 0.25,
                          fontSize: 13,
                          fontWeight: '500',
                        }}>IND</Text>
                        <Text style={{
                          fontSize: 12,
                          color: '#fff'
                        }}>137-8 (20)</Text>
                      </View>
                    </View>

                    <View style={{ flexDirection: 'row' }}>
                      <View
                        style={{
                          bottom: 7,
                          left: width * 0.08
                        }}>

                        <Text style={{
                          color: '#fff',
                          width: width * 0.25,
                          fontSize: 13,
                          fontWeight: '500',
                        }}>PAK</Text>
                        <Text style={{
                          fontSize: 12,
                          color: 'yellow'
                        }}>138-5 (19)</Text>
                      </View>
                      <Image
                        style={{
                          width: width * 0.12,
                          height: height * 0.065,
                          alignSelf: 'center',
                          marginVertical: height * 0.01,
                          marginVertical: height * 0.01,
                        }}
                        source={require('../../../assets/icons/flag2.png')}
                      />

                    </View>
                  </View>
                  <View style={{
                    borderTopColor: '#CBC3E3',
                    borderTopWidth: 1,
                    padding: 8,
                    borderBottomLeftRadius: 8,
                    borderBottomEndRadius: 8
                  }}>
                    <Text
                      style={{
                        color: '#fff',
                        fontSize: 14,
                      }}>India won by 5 wkts
                    </Text>
                  </View>
                </View>
                {/* </LinearGradient> */}
              </TouchableOpacity>
            </ImageBackground>

            <ImageBackground source={require('../../../assets/images/bgimg.png')}
              resizeMode="cover"
              style={{
                alignSelf: 'center',
                padding: width * 0.03,
                paddingVertical: height * 0.02,
                marginBottom: height * 0.01,
                margin: 2
              }}
              imageStyle={{ borderRadius: 25 }}>
              <TouchableOpacity onPress={() => navigation.navigate('LiveMatches')}>
                {/* <LinearGradient
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 2 }}
                colors={[Colors.PRIMARY_2, '#fff']}
                style={{
                  width: '98%',
                  elevation: 10,
                  borderRadius: 25,
                  alignSelf: 'center',
                  padding: width * 0.03,
                  paddingVertical: height * 0.02,
                  marginBottom: height * 0.015
                }}> */}
                <View>
                  <View style={{
                    flexDirection: 'row',
                    height: height * 0.06,
                    borderTopLeftRadius: 8,
                    borderTopEndRadius: 8,
                    justifyContent: 'space-between',
                    padding: 10
                  }}>
                    <Text
                      style={styles.live_heading}>
                      Live Matche
                    </Text>
                    <MaterialCommunityIcons
                      name='bell'
                      size={20}
                      color={'#fff'}
                    />
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      height: height * 0.1,
                      borderTopColor: '#CBC3E3',
                      borderTopWidth: 1,
                      justifyContent: 'space-between',
                      padding: 30
                    }}
                  >
                    <View style={{ flexDirection: 'row' }}>
                      <Image
                        style={{
                          width: width * 0.12,
                          height: height * 0.065,
                          alignSelf: 'center',
                          marginVertical: height * 0.01,
                          marginVertical: height * 0.01,
                        }}
                        source={require('../../../assets/icons/flag1.png')}
                      />
                      <View
                        style={{
                          left: 10,
                          bottom: 7
                        }}>

                        <Text style={{
                          color: '#fff',
                          width: width * 0.25,
                          fontSize: 13,
                          fontWeight: '500',
                        }}>IND</Text>
                        <Text style={{
                          fontSize: 12,
                          color: "#fff"
                        }}>Bat to yet</Text>
                      </View>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                      <View
                        style={{
                          bottom: 7,
                          left: width * 0.1
                        }}>
                        <Text style={{
                          color: '#fff',
                          width: width * 0.25,
                          fontSize: 13,
                          fontWeight: '500',
                        }}>PAK</Text>
                        <Text style={{
                          fontSize: 12,
                          color: 'yellow'
                        }}>51-1 (6.5)</Text>
                      </View>
                      <Image
                        style={{
                          width: width * 0.12,
                          height: height * 0.065,
                          alignSelf: 'center',
                          marginVertical: height * 0.01,
                          marginVertical: height * 0.01,
                        }}
                        source={require('../../../assets/icons/flag2.png')}
                      />

                    </View>
                  </View>
                  <View style={{
                    borderTopColor: '#CBC3E3',
                    borderTopWidth: 1,
                    padding: 8,
                    borderBottomLeftRadius: 8,
                    borderBottomEndRadius: 8
                  }}>
                    <Text
                      style={{
                        color: '#fff',
                        fontSize: 14,
                      }}>Match postponed
                    </Text>
                  </View>
                </View>
                {/* </LinearGradient> */}
              </TouchableOpacity>
            </ImageBackground>

          </ScrollView>

          {/* video section  */}
          <View
            style={{
              height: height * 0.37,
              width: '100%',
              backgroundColor: Colors.PRIMARY_2,
              marginVertical: height * 0.008,
              borderRadius: 25,
              elevation: 10
            }}>
            <Image
              style={{
                width: '100%',
                height: '70%',
                resizeMode: 'contain',
                borderRadius: 25,
                borderBottomLeftRadius: 80,
                position: 'absolute',
                top: -5

              }}
              source={require('../../../assets/images/img4.jpg')}
            />
            <TouchableOpacity
              onPress={handlePress}
              style={{
                borderColor: '#fff',
                height: height * 0.1,
                width: height * 0.1,
                borderRadius: 50,
                borderWidth: 2,
                position: 'absolute',
                top: height * 0.092,
                justifyContent: 'center',
                opacity: 0.5,
                alignSelf: 'center',
              }}>
              <View style={{
                backgroundColor: '#fff',
                height: height * 0.087,
                width: height * 0.087,
                borderRadius: 50,
                justifyContent: 'center',
                paddingLeft: 5,
                alignSelf: 'center',
              }}>
                <Entypo
                  name='controller-play'
                  size={40}
                  color={Colors.PRIMARY_2}
                  style={{
                    alignSelf: 'center',

                  }}
                />
              </View>
            </TouchableOpacity>

            <View style={{
              position: 'absolute',
              bottom: height * 0.038,
              alignSelf: 'center',
            }}>

              <View style={{
                backgroundColor: Colors.PRIMARY_3,
                width: width * 0.36,
                padding: 10,
                borderRadius: 8,
                alignSelf: 'center',
              }}>
                <Text style={{
                  color: '#fff',
                  textAlign: 'center',
                  fontSize: 11,
                  fontWeight: '600',
                  letterSpacing: 0.6
                }}>
                  CWC 01:01 Mins
                </Text>
              </View>

              <View style={{
                alignSelf: 'center',
                top: height * 0.014,
                textAlign: 'center'
              }}>
                <Text style={{
                  color: '#fff',
                  textAlign: 'center',
                  fontSize: 13.5,
                  fontWeight: '500'
                }}>
                  2019- The year of the Cricket World Cup
                </Text>
                <Text style={{
                  color: Colors.PRIMARY_3,
                  textAlign: 'center',
                  fontSize: 13,
                  fontWeight: '700'
                }}>
                  01 Jan 2019
                </Text>
              </View>
            </View>
          </View>

          {/* min video section  */}
          <View
            style={{
              height: height * 0.256,
              width: '100%',
              backgroundColor: Colors.PRIMARY_2,
              marginBottom: height * 0.025,
              borderRadius: 25,
              elevation: 10,
              flexDirection: 'row',
              justifyContent: 'center',
            }}>

            <View style={{
              width: '45%',
              height: '50%',
              marginTop: height * 0.02,
            }}>
              <Image
                style={{
                  width: '98%',
                  height: '120%',
                  resizeMode: 'contain',
                  borderRadius: 35,
                  borderBottomRightRadius: 240,
                  borderTopRightRadius: 240,

                }}
                source={require('../../../assets/images/img9.jpg')}
              />
              <TouchableOpacity
                onPress={handlePress}
                style={{
                  borderColor: '#fff',
                  height: height * 0.055,
                  width: height * 0.055,
                  borderRadius: 50,
                  borderWidth: 2,
                  justifyContent: 'center',
                  opacity: 0.7,
                  position: 'absolute',
                  top: height * 0.06,
                  alignSelf: 'center',
                }}>
                <View style={{
                  backgroundColor: '#fff',
                  height: height * 0.043,
                  width: height * 0.043,
                  borderRadius: 50,
                  justifyContent: 'center',
                  paddingLeft: 5,
                  alignSelf: 'center',
                }}>
                  <Entypo
                    name='controller-play'
                    size={25}
                    color={Colors.PRIMARY_2}
                    style={{
                      alignSelf: 'center',

                    }}
                  />
                </View>
              </TouchableOpacity>

              <View style={{
                backgroundColor: Colors.PRIMARY_3,
                padding: 5,
                borderRadius: 8,
                paddingHorizontal: 9,
                bottom: height * 0.02,
                alignSelf: 'center'
              }}>
                <Text style={{
                  color: '#fff',
                  textAlign: 'center',
                  fontSize: 9,
                  fontWeight: '600',
                  letterSpacing: 0.6
                }}>
                  01:01
                </Text>
              </View>

              <View style={{
                bottom: height * 0.015,
              }}>
                <Text style={{
                  color: '#fff',
                  fontSize: 10,
                  fontWeight: '500',
                  paddingLeft: width * 0.03,
                  width: width * 0.25
                }}>
                  NEL vs Cricket World Cup
                </Text>
              </View>
            </View>

            <View style={{
              width: '45%',
              height: '50%',
              paddingLeft: 10,
              marginTop: height * 0.025,
            }}>
              <Image
                style={{
                  width: '98%',
                  height: '120%',
                  resizeMode: 'contain',
                  borderRadius: 35,
                  borderBottomRightRadius: 240,
                  borderTopRightRadius: 240,

                }}
                source={require('../../../assets/images/img7.jpg')}
              />
              <TouchableOpacity
                onPress={handlePress}
                style={{
                  borderColor: '#fff',
                  height: height * 0.055,
                  width: height * 0.055,
                  borderRadius: 50,
                  borderWidth: 2,
                  justifyContent: 'center',
                  opacity: 0.7,
                  position: 'absolute',
                  top: height * 0.06,
                  alignSelf: 'center',
                }}>
                <View style={{
                  backgroundColor: '#fff',
                  height: height * 0.043,
                  width: height * 0.043,
                  borderRadius: 50,
                  justifyContent: 'center',
                  paddingLeft: 5,
                  alignSelf: 'center',
                }}>
                  <Entypo
                    name='controller-play'
                    size={25}
                    color={Colors.PRIMARY_2}
                    style={{
                      alignSelf: 'center',

                    }}
                  />
                </View>
              </TouchableOpacity>

              <View style={{
                backgroundColor: Colors.PRIMARY_3,
                padding: 5,
                borderRadius: 8,
                paddingHorizontal: 9,
                bottom: height * 0.02,
                alignSelf: 'center'
              }}>
                <Text style={{
                  color: '#fff',
                  textAlign: 'center',
                  fontSize: 9,
                  fontWeight: '600',
                  letterSpacing: 0.6
                }}>
                  01:01
                </Text>
              </View>

              <View style={{
                bottom: height * 0.015,
              }}>
                <Text style={{
                  color: '#fff',
                  fontSize: 10,
                  fontWeight: '500',
                  paddingLeft: width * 0.03,
                }}>
                  The Cricket World Cup Carnival is coming
                </Text>
              </View>
            </View>

          </View>

          {/* Latest News  */}
          <View style={{
            paddingHorizontal: 1
          }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text
                style={{
                  fontSize: 24,
                  fontWeight: '500',
                  color: '#000',
                }}>
                Latest News
              </Text>
              <TouchableOpacity onPress={() => navigation.navigate('MoreNews')}>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: '500',
                    color: Colors.PRIMARY_2,
                  }}>more</Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              style={{ paddingTop: height * 0.016 }}
              horizontal={true}>
              <TouchableOpacity
                style={styles.news_card}
                onPress={() => navigation.navigate('FullNews')}
              >
                <View >
                  <Image
                    style={styles.quiz_img}
                    source={require('../../../assets/images/img6.png')}
                  />
                  <View style={{
                    padding: height * 0.01,
                  }}>
                    <Text style={styles.title}>IND vs NZ Live 1st ODI Highlights: Bracewell heroics in vain as India edge NZ in high-scoring thriller</Text>
                    <Text style={styles.sub_title}>22:13 (IST) Jan 18</Text>
                  </View>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => navigation.navigate('FullNews')}
                style={styles.news_card}
              >
                <View >
                  <Image
                    style={styles.quiz_img}
                    source={require('../../../assets/images/img8.png')}
                  />
                  <View style={{
                    padding: height * 0.01,
                  }}>
                    <Text style={styles.title}>IND vs NZ Live 1st ODI Highlights: Bracewell heroics in vain as India edge NZ in high-scoring thriller</Text>
                    <Text style={styles.sub_title}>22:13 (IST) Jan 18</Text>
                  </View>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.news_card}
                onPress={() => navigation.navigate('FullNews')}
              >
                <View >
                  <Image
                    style={styles.quiz_img}
                    source={require('../../../assets/images/img3.png')}
                  />
                  <View style={{
                    padding: height * 0.01,
                  }}>
                    <Text style={styles.title}>IND vs NZ Live 1st ODI Highlights: Bracewell heroics in vain as India edge NZ in high-scoring thriller</Text>
                    <Text style={styles.sub_title}>22:13 (IST) Jan 18</Text>
                  </View>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.news_card}
                onPress={() => navigation.navigate('FullNews')}
              >
                <View >
                  <Image
                    style={styles.quiz_img}
                    source={require('../../../assets/images/img2.png')}
                  />
                  <View style={{
                    padding: height * 0.01,
                  }}>
                    <Text style={styles.title}>IND vs NZ Live 1st ODI Highlights: Bracewell heroics in vain as India edge NZ in high-scoring thriller</Text>
                    <Text style={styles.sub_title}>22:13 (IST) Jan 18</Text>
                  </View>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.news_card}
                onPress={() => navigation.navigate('FullNews')}
              >
                <View >
                  <Image
                    style={styles.quiz_img}
                    source={require('../../../assets/images/img4.jpg')}
                  />
                  <View style={{
                    padding: height * 0.01,
                  }}>
                    <Text style={styles.title}>IND vs NZ Live 1st ODI Highlights: Bracewell heroics in vain as India edge NZ in high-scoring thriller</Text>
                    <Text style={styles.sub_title}>22:13 (IST) Jan 18</Text>
                  </View>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.news_card}
                onPress={() => navigation.navigate('FullNews')}
              >
                <View >
                  <Image
                    style={styles.quiz_img}
                    source={require('../../../assets/images/img8.png')}
                  />
                  <View style={{
                    padding: height * 0.01,
                  }}>
                    <Text style={styles.title}>IND vs NZ Live 1st ODI Highlights: Bracewell heroics in vain as India edge NZ in high-scoring thriller</Text>
                    <Text style={styles.sub_title}>22:13 (IST) Jan 18</Text>
                  </View>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.news_card}
                onPress={() => navigation.navigate('FullNews')}
              >
                <View >
                  <Image
                    style={styles.quiz_img}
                    source={require('../../../assets/images/img3.png')}
                  />
                  <View style={{
                    padding: height * 0.01,
                  }}>
                    <Text style={styles.title}>IND vs NZ Live 1st ODI Highlights: Bracewell heroics in vain as India edge NZ in high-scoring thriller</Text>
                    <Text style={styles.sub_title}>22:13 (IST) Jan 18</Text>
                  </View>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.news_card}
                onPress={() => navigation.navigate('FullNews')}
              >
                <View >
                  <Image
                    style={styles.quiz_img}
                    source={require('../../../assets/images/img2.png')}
                  />
                  <View style={{
                    padding: height * 0.01,
                  }}>
                    <Text style={styles.title}>IND vs NZ Live 1st ODI Highlights: Bracewell heroics in vain as India edge NZ in high-scoring thriller</Text>
                    <Text style={styles.sub_title}>22:13 (IST) Jan 18</Text>
                  </View>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.news_card}
                onPress={() => navigation.navigate('FullNews')}
              >
                <View >
                  <Image
                    style={styles.quiz_img}
                    source={require('../../../assets/images/img4.jpg')}
                  />
                  <View style={{
                    padding: height * 0.01,
                  }}>
                    <Text style={styles.title}>IND vs NZ Live 1st ODI Highlights: Bracewell heroics in vain as India edge NZ in high-scoring thriller</Text>
                    <Text style={styles.sub_title}>22:13 (IST) Jan 18</Text>
                  </View>
                </View>
              </TouchableOpacity>
            </ScrollView>
          </View>

          {/* most watched  */}
          <TouchableOpacity
            onPress={handlePress}
            style={{
              height: height * 0.1,
              width: '100%',
              backgroundColor: Colors.PRIMARY_2,
              marginBottom: height * 0.01,
              borderRadius: 25,
              elevation: 10,
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: height * 0.03,
              paddingHorizontal: width * 0.02
            }}>
            <View style={{
              justifyContent: 'center',
              left: width * 0.05
            }}>
              <Text
                style={{
                  color: '#fff',
                  textAlign: 'center',
                  fontSize: 14,
                  fontWeight: '600'
                }}>
                Most Watched
              </Text>
              <Text
                style={{
                  color: Colors.MUTE_ICON,
                  textAlign: 'center',
                  fontSize: 9,
                  fontWeight: '600',
                  letterSpacing: 3
                }}>VIDEOES</Text>
            </View>
            <View style={{
              justifyContent: 'center'
            }}>
              <Image
                style={{
                  width: width * 0.52,
                  height: width * 0.27,
                  resizeMode: 'contain',
                  position: 'absolute',
                  bottom: 0,
                  right: 0
                }}
                source={require('../../../assets/images/img18.png')}
              />
            </View>
          </TouchableOpacity>

          {/* quiz section  */}
          <View style={{
            marginVertical: height * 0.012
          }}>
            <TouchableOpacity onPress={() => navigation.navigate('Quiz')}>
              <LinearGradient
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0 }}
                colors={[Colors.PRIMARY_3, Colors.PRIMARY_2]}
                style={{
                  width: '100%',
                  // height: 100,
                  borderRadius: 25,
                  alignSelf: 'center',
                  padding: width * 0.03,
                  paddingVertical: height * 0.03,
                  marginBottom: height * 0.015
                }}>
                <View style={{ flexDirection: 'row' }}>
                  <MaterialIcons
                    name='group'
                    size={20}
                    color={'#fff'}
                  />
                  <Text
                    style={{
                      fontSize: 12,
                      color: 'white',
                      top: 1,
                      left: width * 0.02
                    }}>
                    60K+ Participants
                  </Text>
                </View>
                <Text style={styles.para_text}>
                  T20 Match 2022 Finale Quiz.
                </Text>
                <Text
                  style={{ fontSize: 14, color: '#fff' }}>
                  Sint quia recusandae officiis neque eaque maiores is cupiditate tempora qui.
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Quiz')}>
              <LinearGradient
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0 }}
                colors={[Colors.PRIMARY_2, Colors.PRIMARY_1]}
                style={{
                  width: '100%',
                  // height: 100,
                  borderRadius: 25,
                  alignSelf: 'center',
                  padding: width * 0.03,
                  paddingVertical: height * 0.03,
                }}>
                <View style={{ flexDirection: 'row' }}>
                  <MaterialIcons
                    name='group'
                    size={20}
                    color={'#fff'}
                  />
                  <Text
                    style={{
                      fontSize: 12,
                      color: 'white',
                      top: 1,
                      left: width * 0.02
                    }}>
                    25K+ Participants
                  </Text>
                </View>
                <Text style={styles.para_text}>
                  TATA IPL 2022 Finale Quiz.
                </Text>
                <Text
                  style={{ fontSize: 14, color: '#fff' }}>
                  Sint quia recusandae officiis neque eaque maiores is cupiditate tempora qui.
                </Text>
              </LinearGradient>
            </TouchableOpacity>

          </View>
        </View>

        {/* Squard List section  */}
        <View style={{
          height: height * 0.99,
          marginTop: height * 0.01,
          zIndex: 1,
        }}>
          <View style={{
            width: '100%',
            height: height * 0.295,
            backgroundColor: Colors.PRIMARY_2,
            zIndex: 2,
          }}>
            <Image
              style={{
                width: '100%',
                height: '100%',
                resizeMode: 'contain',
                opacity: 0.5,

              }}
              source={require('../../../assets/images/img3.png')}
            />
            <View
              style={{
                width: '100%',
                backgroundColor: Colors.LIGHT_SKY,
                position: 'absolute',
                top: height * 0.19,
                elevation: 10,
                opacity: 1,
                zIndex: 3,
                borderTopLeftRadius: 50,
                borderTopRightRadius: 50,
                paddingHorizontal: width * 0.05,
                paddingVertical: width * 0.06
              }}
            >
              <Image
                style={{
                  width: width * 0.18,
                  height: width * 0.18,
                  alignSelf: 'center',
                  borderColor: Colors.LIGHT_SKY,
                  borderWidth: 2,
                  borderRadius: 50,
                  marginTop: height * -0.073
                }}
                source={require('../../../assets/icons/flag1.png')}
              />
              <View style={{
                marginVertical: height * 0.015
              }}>
                <Text
                  style={{
                    color: Colors.PRIMARY_2,
                    textAlign: 'center',
                    fontSize: 25,
                    fontWeight: '500'
                  }}>
                  Most Watched
                </Text>
                <Text
                  style={{
                    color: Colors.PRIMARY_2,
                    textAlign: 'center',
                    fontSize: 13,
                    fontWeight: '500',
                    letterSpacing: 5,
                    marginTop: height * 0.005
                  }}>RANKINGS</Text>

                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    padding: height * 0.02
                  }}>
                  <View
                    style={{
                      borderRadius: 8,
                      backgroundColor: '#055C9D',
                      elevation: 10,
                      width: height * 0.0895,
                      height: height * 0.0895,
                      margin: height * 0.016,
                      justifyContent: 'center',

                    }}>
                    <Text style={{
                      color: '#fff',
                      fontWeight: '500',
                      fontSize: 15,
                      textAlign: 'center',
                      alignSelf: 'center',
                      width: width * 0.08
                    }}>
                      ODI 4
                    </Text>
                  </View>
                  <View
                    style={{
                      borderRadius: 8,
                      backgroundColor: Colors.PRIMARY_3,
                      elevation: 10,
                      width: height * 0.0895,
                      height: height * 0.0895,
                      margin: height * 0.016,
                      justifyContent: 'center',

                    }}>
                    <Text style={{
                      color: '#fff',
                      fontWeight: '500',
                      fontSize: 15,
                      textAlign: 'center',
                      alignSelf: 'center',
                      width: width * 0.09
                    }}>
                      Test 2
                    </Text>
                  </View>

                  <View
                    style={{
                      borderRadius: 8,
                      backgroundColor: '#77dd77',
                      elevation: 10,
                      width: height * 0.0895,
                      height: height * 0.0895,
                      margin: height * 0.016,
                      justifyContent: 'center',

                    }}>
                    <Text style={{
                      color: '#fff',
                      fontWeight: '500',
                      fontSize: 15,
                      textAlign: 'center',
                      alignSelf: 'center',
                      width: width * 0.08
                    }}>
                      T20 2
                    </Text>
                  </View>

                </View>

                <View style={{
                  marginTop: height * 0.02
                }}>
                  <Text
                    style={{
                      color: Colors.PRIMARY_2,
                      fontSize: 25,
                      fontWeight: '500',
                    }}>
                    Squard List
                  </Text>

                  <View style={{
                    flexDirection: 'row',
                    marginTop: height * 0.045,
                  }}>
                    <View style={{
                      borderRadius: 8,
                      backgroundColor: '#fff',
                      elevation: 10,
                      width: '22%',
                      height: '100%',
                      marginRight: width * 0.035
                    }}>
                      <Image
                        style={{
                          width: width * 0.3,
                          height: width * 0.3,
                          alignSelf: 'center',
                          position: 'absolute',
                          bottom: -8
                        }}
                        source={require('../../../assets/images/abdev.png')}
                      />
                    </View>
                    <TouchableOpacity
                      onPress={() => navigation.navigate('BrowsePlayer')}
                      style={{
                        borderRadius: 8,
                        backgroundColor: '#fff',
                        elevation: 10,
                        width: height * 0.33,
                        height: height * 0.099,
                        justifyContent: 'space-between',
                        flexDirection: 'row',
                        padding: height * 0.032
                      }}>
                      <Text
                        style={{
                          color: Colors.PRIMARY_2,
                          fontSize: 14,
                          fontWeight: 'bold',
                          // padding: 10
                        }}>
                        AB de Villiers
                      </Text>
                      <Feather
                        name='arrow-right-circle'
                        size={20}
                        color={'green'}
                        style={{
                          marginTop: height * 0.004,
                        }}
                      />
                    </TouchableOpacity>
                  </View>

                  <View style={{
                    flexDirection: 'row',
                    marginTop: height * 0.045,
                  }}>
                    <View style={{
                      borderRadius: 8,
                      backgroundColor: '#fff',
                      elevation: 10,
                      width: '22%',
                      height: '100%',
                      marginRight: width * 0.035
                    }}>
                      <Image
                        style={{
                          width: width * 0.25,
                          height: width * 0.25,
                          alignSelf: 'center',
                          position: 'absolute',
                          bottom: 0,
                        }}
                        source={require('../../../assets/images/chris.png')}
                      />
                    </View>
                    <TouchableOpacity
                      onPress={() => navigation.navigate('BrowsePlayer')}
                      style={{
                        borderRadius: 8,
                        backgroundColor: '#fff',
                        elevation: 10,
                        width: height * 0.33,
                        height: height * 0.099,
                        justifyContent: 'space-between',
                        flexDirection: 'row',
                        padding: height * 0.032
                      }}>
                      <Text
                        style={{
                          color: Colors.PRIMARY_2,
                          fontSize: 14,
                          fontWeight: 'bold',
                          // padding: 10
                        }}>
                        Chris Morris
                      </Text>
                      <Feather
                        name='arrow-right-circle'
                        size={20}
                        color={'red'}
                        style={{
                          marginTop: height * 0.004,
                        }}
                      />
                    </TouchableOpacity>

                  </View>

                  <View style={{
                    flexDirection: 'row',
                    marginTop: height * 0.045,
                  }}>
                    <View style={{
                      borderRadius: 8,
                      backgroundColor: '#fff',
                      elevation: 10,
                      width: '22%',
                      height: '100%',
                      marginRight: width * 0.035
                    }}>
                      <Image
                        style={{
                          width: width * 0.27,
                          height: width * 0.27,
                          alignSelf: 'center',
                          position: 'absolute',
                          bottom: 0
                        }}
                        source={require('../../../assets/images/david.png')}
                      />
                    </View>
                    <TouchableOpacity
                      onPress={() => navigation.navigate('BrowsePlayer')}
                      style={{
                        borderRadius: 8,
                        backgroundColor: '#fff',
                        elevation: 10,
                        width: height * 0.33,
                        height: height * 0.099,
                        justifyContent: 'space-between',
                        flexDirection: 'row',
                        padding: height * 0.032
                      }}>
                      <Text
                        style={{
                          color: Colors.PRIMARY_2,
                          fontSize: 14,
                          fontWeight: 'bold',
                          // padding: 10
                        }}>
                        David Miller
                      </Text>
                      <Feather
                        name='arrow-right-circle'
                        size={20}
                        color={'green'}
                        style={{
                          marginTop: height * 0.004,
                        }}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* bottom bg gradiant  */}
        <View style={{
          marginBottom: height * 0.1,
          backgroundColor: '#fff'
        }}>

          <LinearGradient
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 0 }}
            colors={[Colors.PRIMARY_2, Colors.PRIMARY_1]}
            style={{
              width: '100%',
              alignSelf: 'center',
              padding: width * 0.03,
            }}>
            <View style={{
              paddingHorizontal: width * 0.01,
              marginTop: height * 0.056
            }}>
              <Text
                style={{
                  color: Colors.LIGHT_SKY,
                  fontSize: 24,
                  fontWeight: '600'
                }}>
                Most Watched
              </Text>

              {/* blue bg video section  */}
              <View
                style={{
                  height: height * 0.37,
                  width: '100%',
                  backgroundColor: Colors.PRIMARY_2,
                  marginVertical: height * 0.02,
                  borderRadius: 25,
                  elevation: 10,

                }}>
                <Image
                  style={{
                    width: '100%',
                    height: '70%',
                    resizeMode: 'contain',
                    borderRadius: 25,
                    borderBottomLeftRadius: 80,
                    position: 'absolute',
                    top: -5
                  }}
                  source={require('../../../assets/images/img8.png')}
                />
                <TouchableOpacity
                  onPress={handlePress}
                  style={{
                    borderColor: '#fff',
                    height: height * 0.1,
                    width: height * 0.1,
                    borderRadius: 50,
                    borderWidth: 2,
                    position: 'absolute',
                    top: height * 0.092,
                    justifyContent: 'center',
                    opacity: 0.5,
                    alignSelf: 'center',
                  }}>
                  <View style={{
                    backgroundColor: '#fff',
                    height: height * 0.087,
                    width: height * 0.087,
                    borderRadius: 50,
                    justifyContent: 'center',
                    paddingLeft: 5,
                    alignSelf: 'center',
                  }}>
                    <Entypo
                      name='controller-play'
                      size={40}
                      color={Colors.PRIMARY_2}
                      style={{
                        alignSelf: 'center',

                      }}
                    />
                  </View>
                </TouchableOpacity>

                <View style={{
                  position: 'absolute',
                  bottom: height * 0.038,
                  alignSelf: 'center',
                }}>

                  <View style={{
                    backgroundColor: Colors.PRIMARY_3,
                    width: width * 0.36,
                    padding: 10,
                    borderRadius: 8,
                    alignSelf: 'center',
                  }}>
                    <Text style={{
                      color: '#fff',
                      textAlign: 'center',
                      fontSize: 11,
                      fontWeight: '600',
                      letterSpacing: 0.6
                    }}>
                      CWC 01:01 Mins
                    </Text>
                  </View>

                  <View style={{
                    alignSelf: 'center',
                    top: height * 0.014,
                    textAlign: 'center'
                  }}>
                    <Text style={{
                      color: '#fff',
                      textAlign: 'center',
                      fontSize: 13.5,
                      fontWeight: '500'
                    }}>
                      2019- The year of the Cricket World Cup
                    </Text>
                    <Text style={{
                      color: Colors.PRIMARY_3,
                      textAlign: 'center',
                      fontSize: 13,
                      fontWeight: '700'
                    }}>
                      01 Jan 2019
                    </Text>
                  </View>
                </View>
              </View>

              {/* blue bg min video section  */}
              <View
                style={{
                  height: height * 0.256,
                  width: '100%',
                  backgroundColor: Colors.PRIMARY_2,
                  marginBottom: height * 0.025,
                  borderRadius: 25,
                  elevation: 10,
                  flexDirection: 'row',
                  justifyContent: 'center',
                }}>

                <View style={{
                  width: '45%',
                  height: '50%',
                  paddingLeft: 10,
                  marginTop: height * 0.02,
                }}>
                  <Image
                    style={{
                      width: height * 0.2,
                      height: height * 0.15,
                      resizeMode: 'contain',
                      borderRadius: 35,
                      borderBottomRightRadius: 240,
                      borderTopRightRadius: 240,

                    }}
                    source={require('../../../assets/images/img2.png')}
                  />
                  <TouchableOpacity
                    onPress={handlePress}
                    style={{
                      borderColor: '#fff',
                      height: height * 0.055,
                      width: height * 0.055,
                      borderRadius: 50,
                      borderWidth: 2,
                      justifyContent: 'center',
                      opacity: 0.7,
                      position: 'absolute',
                      top: height * 0.06,
                      alignSelf: 'center',
                    }}>
                    <View style={{
                      backgroundColor: '#fff',
                      height: height * 0.043,
                      width: height * 0.043,
                      borderRadius: 50,
                      justifyContent: 'center',
                      paddingLeft: 5,
                      alignSelf: 'center',
                    }}>
                      <Entypo
                        name='controller-play'
                        size={25}
                        color={Colors.PRIMARY_2}
                        style={{
                          alignSelf: 'center',

                        }}
                      />
                    </View>
                  </TouchableOpacity>

                  <View style={{
                    backgroundColor: Colors.PRIMARY_3,
                    padding: 5,
                    borderRadius: 8,
                    paddingHorizontal: 9,
                    bottom: height * 0.023,
                    alignSelf: 'center'
                  }}>
                    <Text style={{
                      color: '#fff',
                      textAlign: 'center',
                      fontSize: 9,
                      fontWeight: '600',
                      letterSpacing: 0.6
                    }}>
                      01:01
                    </Text>
                  </View>

                  <View style={{
                    bottom: height * 0.015,
                  }}>
                    <Text style={{
                      color: '#fff',
                      fontSize: 10,
                      fontWeight: '500',
                      paddingLeft: width * 0.03,
                    }}>
                      NEL vs Cricket World Cup

                    </Text>
                  </View>
                </View>

                <View style={{
                  width: '45%',
                  height: '50%',
                  paddingLeft: 10,
                  marginTop: height * 0.02,
                }}>
                  <Image
                    style={{
                      width: height * 0.2,
                      height: height * 0.15,
                      resizeMode: 'contain',
                      borderRadius: 35,
                      borderBottomRightRadius: 240,
                      borderTopRightRadius: 240,

                    }}
                    source={require('../../../assets/images/img6.png')}
                  />
                  <TouchableOpacity
                    onPress={handlePress}
                    style={{
                      borderColor: '#fff',
                      height: height * 0.055,
                      width: height * 0.055,
                      borderRadius: 50,
                      borderWidth: 2,
                      justifyContent: 'center',
                      opacity: 0.7,
                      position: 'absolute',
                      top: height * 0.06,
                      alignSelf: 'center',
                    }}>
                    <View style={{
                      backgroundColor: '#fff',
                      height: height * 0.043,
                      width: height * 0.043,
                      borderRadius: 50,
                      justifyContent: 'center',
                      paddingLeft: 5,
                      alignSelf: 'center',
                    }}>
                      <Entypo
                        name='controller-play'
                        size={25}
                        color={Colors.PRIMARY_2}
                        style={{
                          alignSelf: 'center',

                        }}
                      />
                    </View>
                  </TouchableOpacity>

                  <View style={{
                    backgroundColor: Colors.PRIMARY_3,
                    padding: 5,
                    borderRadius: 8,
                    paddingHorizontal: 9,
                    bottom: height * 0.023,
                    alignSelf: 'center'
                  }}>
                    <Text style={{
                      color: '#fff',
                      textAlign: 'center',
                      fontSize: 9,
                      fontWeight: '600',
                      letterSpacing: 0.6
                    }}>
                      01:01
                    </Text>
                  </View>

                  <View style={{
                    bottom: height * 0.015,
                  }}>
                    <Text style={{
                      color: '#fff',
                      fontSize: 10,
                      fontWeight: '500',
                      paddingLeft: width * 0.03,
                    }}>
                      The Cricket World Cup Carnival is coming
                    </Text>
                  </View>
                </View>

              </View>

              {/* blue bg most watched  */}
              <TouchableOpacity
                onPress={handlePress}
                style={{
                  height: height * 0.1,
                  width: '100%',
                  backgroundColor: Colors.PRIMARY_2,
                  marginBottom: height * 0.01,
                  borderRadius: 25,
                  elevation: 10,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: height * 0.09,
                  paddingHorizontal: width * 0.02
                }}>

                <View style={{
                  justifyContent: 'center',
                  left: width * 0.05
                }}>
                  <Text
                    style={{
                      color: '#fff',
                      textAlign: 'center',
                      fontSize: 14,
                      fontWeight: '600'
                    }}>
                    Most Watched
                  </Text>
                  <Text
                    style={{
                      color: Colors.MUTE_ICON,
                      textAlign: 'center',
                      fontSize: 9,
                      fontWeight: '600',
                      letterSpacing: 3
                    }}>VIDEOES</Text>
                </View>

                <Image
                  style={{
                    width: width * 0.62,
                    height: width * 0.37,
                    resizeMode: 'contain',
                    position: 'absolute',
                    bottom: 0,
                    right: -15
                  }}
                  source={require('../../../assets/images/img19.png')}
                />

              </TouchableOpacity>

              {/* blue bg gradian  */}
              <View style={{
                marginVertical: height * 0.012,
              }}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Quiz')}>
                  <LinearGradient
                    start={{ x: 0, y: 1 }}
                    end={{ x: 1, y: 0 }}
                    colors={[Colors.PRIMARY_3, Colors.PRIMARY_2]}
                    style={{
                      width: '100%',
                      // height: 100,
                      borderRadius: 25,
                      alignSelf: 'center',
                      padding: width * 0.03,
                      paddingVertical: height * 0.03,
                      marginBottom: height * 0.015
                    }}>
                    <View style={{ flexDirection: 'row' }}>
                      <MaterialIcons
                        name='group'
                        size={20}
                        color={'#fff'}
                      />
                      <Text
                        style={{
                          fontSize: 12,
                          color: 'white',
                          top: 1,
                          left: width * 0.02
                        }}>
                        25K+ Participants
                      </Text>
                    </View>
                    <Text style={styles.para_text}>
                      TATA IPL 2022 Finale Quiz.
                    </Text>
                    <Text
                      style={{ fontSize: 14, color: '#fff' }}>
                      Sint quia recusandae officiis neque eaque maiores is cupiditate tempora quiz.
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>

                <View style={{
                  marginTop: height * 0.02
                }}>
                  <TouchableOpacity style={{
                    borderRadius: 8,
                    backgroundColor: 'rgba(0,0,0,0.6)',
                    width: '100%',
                    height: height * 0.08,
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                    padding: height * 0.023,
                    marginVertical: height * 0.01
                  }}>
                    <Text
                      style={{
                        color: Colors.MUTE_ICON,
                        fontSize: 16,
                        fontWeight: 'bold',
                        // padding: 10
                      }}>
                      Betting
                    </Text>
                    <Feather
                      name='arrow-right-circle'
                      size={20}
                      color={'green'}
                      style={{
                        marginTop: height * 0.004,
                      }}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity style={{
                    borderRadius: 8,
                    backgroundColor: 'rgba(0,0,0,0.6)',
                    width: '100%',
                    height: height * 0.08,
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                    padding: height * 0.023,
                    marginVertical: height * 0.01
                  }}>
                    <Text
                      style={{
                        color: Colors.MUTE_ICON,
                        fontSize: 16,
                        fontWeight: 'bold',
                        // padding: 10
                      }}>
                      Results
                    </Text>
                    <Feather
                      name='arrow-right-circle'
                      size={20}
                      color={'green'}
                      style={{
                        marginTop: height * 0.004,
                      }}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity style={{
                    borderRadius: 8,
                    backgroundColor: 'rgba(0,0,0,0.6)',
                    width: '100%',
                    height: height * 0.08,
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                    padding: height * 0.023,
                    marginVertical: height * 0.01
                  }}>
                    <Text
                      style={{
                        color: Colors.MUTE_ICON,
                        fontSize: 16,
                        fontWeight: 'bold',
                        // padding: 10
                      }}>
                      Tours
                    </Text>
                    <Feather
                      name='arrow-right-circle'
                      size={20}
                      color={'green'}
                      style={{
                        marginTop: height * 0.004,
                      }}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity style={{
                    borderRadius: 8,
                    backgroundColor: 'rgba(0,0,0,0.6)',
                    width: '100%',
                    height: height * 0.08,
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                    padding: height * 0.023,
                    marginVertical: height * 0.01
                  }}>
                    <Text
                      style={{
                        color: Colors.MUTE_ICON,
                        fontSize: 16,
                        fontWeight: 'bold',
                        // padding: 10
                      }}>
                      Most Watched
                    </Text>
                    <Feather
                      name='arrow-right-circle'
                      size={20}
                      color={'green'}
                      style={{
                        marginTop: height * 0.004,
                      }}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity style={{
                    borderRadius: 8,
                    backgroundColor: 'rgba(0,0,0,0.6)',
                    width: '100%',
                    height: height * 0.08,
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                    padding: height * 0.023,
                    marginVertical: height * 0.01
                  }}>
                    <Text
                      style={{
                        color: Colors.MUTE_ICON,
                        fontSize: 16,
                        fontWeight: 'bold',
                        // padding: 10
                      }}>
                      Videos Hub
                    </Text>
                    <Feather
                      name='arrow-right-circle'
                      size={20}
                      color={'green'}
                      style={{
                        marginTop: height * 0.004,
                      }}
                    />
                  </TouchableOpacity>
                </View>


                {/* most watched  */}
                <View style={{
                  marginTop: height * 0.035,

                }}>
                  <Text
                    style={{
                      fontSize: 25,
                      fontWeight: '500',
                      color: Colors.LIGHT_SKY,
                    }}>
                    Players Hub
                  </Text>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('BrowseTeams')}
                    style={{
                      height: height * 0.1,
                      width: '100%',
                      backgroundColor: Colors.LIGHT_SKY,
                      marginBottom: height * 0.04,
                      borderRadius: 25,
                      elevation: 10,
                      marginTop: height * 0.08,
                      justifyContent: 'center',
                      alignSelf: 'center',

                    }}>

                    <View style={{
                    }}>
                      <Image
                        style={{
                          width: width * 0.9,
                          height: width * 0.65,
                          resizeMode: 'contain',
                          alignSelf: 'center',
                          marginBottom: height * 0.04,
                        }}
                        source={require('../../../assets/images/img21.png')}
                      />
                    </View>
                  </TouchableOpacity>
                  <View style={{
                    width: '100%',
                    height: 1.7,
                    backgroundColor: Colors.PRIMARY_1,
                    marginTop: height * 0.013,
                    opacity: 0.5
                  }}>

                  </View>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('BrowseTeams')}
                    style={{
                      height: height * 0.1,
                      width: '100%',
                      backgroundColor: Colors.LIGHT_SKY,
                      marginBottom: height * 0.04,
                      borderRadius: 25,
                      elevation: 10,
                      marginTop: height * 0.08,
                      justifyContent: 'center',
                      alignSelf: 'center',

                    }}>

                    <View style={{
                    }}>
                      <Image
                        style={{
                          width: width * 0.9,
                          height: width * 0.65,
                          resizeMode: 'contain',
                          alignSelf: 'center',
                          marginBottom: height * 0.04,
                        }}
                        source={require('../../../assets/images/img22.png')}
                      />
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </LinearGradient>

          {/* timeline section  */}
          <LinearGradient
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 0 }}
            colors={[Colors.PRIMARY_2, Colors.PRIMARY_1]}
            style={{
              width: '100%',
              alignSelf: 'center',
              padding: width * 0.03,
            }}>
            <View style={{
              padding: 10,
              // backgroundColor: Colors.PRIMARY_2
            }}>
              <View style={{}}>
                <Text
                  style={{
                    fontSize: 22,
                    fontWeight: '500',
                    color: '#fff',
                    paddingTop: height * 0.01
                  }}>
                  T20 WORLD CUP TIMELINE
                </Text>
              </View>
              <ScrollView
                style={{ paddingTop: height * 0.025 }}
                horizontal={true}>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={styles.timeline_img}
                    source={require('../../../assets/icons/flag1.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>India</Text>
                    <Text style={styles.timeline_year}>2021</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={styles.timeline_img}
                    source={require('../../../assets/icons/flag2.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>Pakistan</Text>
                    <Text style={styles.timeline_year}>2014</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={styles.timeline_img}
                    source={require('../../../assets/icons/flag1.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>India</Text>
                    <Text style={styles.timeline_year}>2012</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={styles.timeline_img}
                    source={require('../../../assets/icons/flag1.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>India</Text>
                    <Text style={styles.timeline_year}>2010</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={styles.timeline_img}
                    source={require('../../../assets/icons/flag2.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>Pakistan</Text>
                    <Text style={styles.timeline_year}>2007</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={styles.timeline_img}
                    source={require('../../../assets/icons/flag1.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>India</Text>
                    <Text style={styles.timeline_year}>2009</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={styles.timeline_img}
                    source={require('../../../assets/icons/flag2.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>Pakistan</Text>
                    <Text style={styles.timeline_year}>2004</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={styles.timeline_img}
                    source={require('../../../assets/icons/flag2.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>Pakistan</Text>
                    <Text style={styles.timeline_year}>2003</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={styles.timeline_img}
                    source={require('../../../assets/icons/flag1.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>India</Text>
                    <Text style={styles.timeline_year}>2002</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={styles.timeline_img}
                    source={require('../../../assets/icons/flag2.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>Pakistan</Text>
                    <Text style={styles.timeline_year}>2001</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={styles.timeline_img}
                    source={require('../../../assets/icons/flag2.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>Pakistan</Text>
                    <Text style={styles.timeline_year}>2000</Text>
                  </View>
                </TouchableOpacity>

              </ScrollView>
            </View>
          </ LinearGradient>

          {/* ICC CRICKET Rankings section  */}
          <LinearGradient
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 0 }}
            colors={[Colors.PRIMARY_2, Colors.LIGHT_BG]}
            style={{
              width: '100%',
              alignSelf: 'center',
              padding: width * 0.03,
            }}>
            <View style={{
              padding: 10,
              // backgroundColor: '#fff'
            }}>
              <View style={{}}>
                <Text
                  style={{
                    fontSize: 22,
                    fontWeight: '500',
                    color: '#000',
                    paddingTop: height * 0.012
                  }}>
                  ICC CRICKET Rankings
                </Text>
              </View>
              <ScrollView
                style={{ paddingTop: height * 0.025 }}
                horizontal={true}>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={styles.timeline_img}
                    source={require('../../../assets/icons/flag1.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>India</Text>
                    <Text style={styles.rating}>Rating: 129</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={styles.timeline_img}
                    source={require('../../../assets/icons/flag2.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>Pakistan</Text>
                    <Text style={styles.rating}>Rating: 128</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={[styles.timeline_img,
                    ]}
                    source={require('../../../assets/icons/us.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>America</Text>
                    <Text style={styles.rating}>Rating: 128</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={styles.timeline_img}
                    source={require('../../../assets/icons/flag1.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>West Indies</Text>
                    <Text style={styles.rating}>Rating: 128</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={styles.timeline_img}
                    source={require('../../../assets/icons/flag2.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>New Zealand</Text>
                    <Text style={styles.rating}>Rating: 128</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={[styles.timeline_img,
                    ]}
                    source={require('../../../assets/icons/us.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>England</Text>
                    <Text style={styles.rating}>Rating: 129</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={styles.timeline_img}
                    source={require('../../../assets/icons/flag2.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>Namibia</Text>
                    <Text style={styles.rating}>Rating: 129</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.timeline_section}
                  onPress={handlePressContent}
                >
                  <Image
                    style={[styles.timeline_img,
                    ]}
                    source={require('../../../assets/icons/us.png')}
                  />
                  <View style={{
                    padding: height * 0.005,
                    alignSelf: 'center'
                  }}>
                    <Text style={styles.timeline_title}>Banladesh</Text>
                    <Text style={styles.rating}>Rating: 129</Text>
                  </View>
                </TouchableOpacity>

              </ScrollView>
            </View>
          </ LinearGradient>

        </View>

      </ScrollView>
      <BottomTab {...props} />

      <Modal
        visible={enquiryModal}
        onDismiss={() => setEnquiryModal(false)}
        transparent={true}
        animationType={'fade'}
      >
        <View style={{ flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.7)' }}>
          <View style={styles.modal}>

            <Text
              style={{
                fontSize: 20,
                color: '#fff',
                textAlign: 'center',
                width: '85%',
                alignSelf: 'center',
                fontWeight: '500',
                marginVertical: height * 0.02
              }}>
              Enquiry Form
            </Text>

            <Image
              style={{
                width: height * 0.11,
                height: height * 0.11,
                resizeMode: 'contain',
                alignSelf: 'center'
              }}
              source={require('../../../assets/images/logo.png')}
            />
            <ScrollView>
              <View style={{ marginTop: height * 0.013, width: '88%', alignSelf: 'center' }}>
                <Text style={styles.label_type}>Name</Text>
                <TextInput
                  style={styles.info_card}
                  placeholder="Enter your name"
                  placeholderTextColor="gray"
                  keyboardType='default'
                //   onChangeText={Login => setLogin(Login)}
                />
              </View>

              <View style={{ marginTop: height * 0.013, width: '88%', alignSelf: 'center' }}>
                <Text style={styles.label_type}>Mobile</Text>
                <TextInput
                  style={styles.info_card}
                  placeholder="Enter your mobile no."
                  placeholderTextColor="gray"
                  keyboardType='phone-pad'
                  maxLength={10}
                />
              </View>

              <View style={{ marginTop: height * 0.013, width: '88%', alignSelf: 'center' }}>
                <Text style={styles.label_type}>Email</Text>
                <TextInput
                  style={styles.info_card}
                  placeholder="Enter your e-mail"
                  placeholderTextColor="gray"
                  keyboardType='email-address'
                />
              </View>

              <View style={{ marginTop: height * 0.013, width: '88%', alignSelf: 'center' }}>
                <Text style={styles.label_type}>Your Interest for Sportsdaddy</Text>
                <Dropdown
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  labelStyle={styles.labelStyle}
                  itemTextStyle={styles.itemTextStyle}
                  iconStyle={styles.iconStyle}
                  style={styles.info_card}
                  data={Data}
                  search={false}
                  maxHeight={300}
                  labelField="label"
                  valueField="value"
                  placeholder="Select"
                  searchPlaceholder="Search..."
                  value={interestType}
                  onChange={interestType => {
                    setInterestType(interestType);
                  }}
                />
              </View>

              <View style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignSelf: 'center',
                marginTop: height * 0.1
              }}>
                <TouchableOpacity style={[styles.modalBtn, { backgroundColor: '#000' }]} onPress={() => setEnquiryModal(false)}>
                  <Text
                    style={{
                      fontSize: 15,
                      color: Colors.White,
                      fontWeight: '500',
                      textAlign: 'center',
                    }}>
                    Cancel
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalBtn}
                  onPress={() => setEnquiryModal(false)}>
                  <Text
                    style={{
                      fontSize: 15,
                      color: Colors.White,
                      fontWeight: '500',
                      textAlign: 'center',
                    }}>
                    Submit
                  </Text>
                </TouchableOpacity>
              </View>
            </ScrollView>

          </View>
        </View>

      </Modal>

      <TouchableOpacity
        onPress={() => setEnquiryModal(true)}
        style={{
          height: height * 0.072,
          width: height * 0.072,
          backgroundColor: Colors.PRIMARY_3,
          position: 'absolute',
          borderRadius: 50,
          bottom: height * 0.1,
          right: height * 0.008,
          justifyContent: 'center'
        }}>
        <AntDesign
          name='plus'
          size={30}
          color={'#fff'}
          style={{
            alignSelf: 'center',
          }}
        />
      </TouchableOpacity>
    </SafeAreaView>
  );
};
export default Home;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  info_card: {
    width: '100%',
    height: height * 0.065,
    backgroundColor: '#fff',
    elevation: 6,
    alignSelf: 'center',
    marginVertical: height * 0.006,
    paddingHorizontal: width * 0.03,
    borderRadius: 4,
    color: '#000', fontSize: 14, fontWeight: '500',
  },
  label_type: { color: '#fff', fontSize: 14, fontWeight: '500' },
  modalBtn: {
    width: '42%',
    backgroundColor: Colors.PRIMARY_3,
    alignSelf: 'center',
    borderRadius: 8,
    height: height * 0.068,
    justifyContent: 'center',
    // marginTop: height * 0.03,
    elevation: 10,
    margin: 4
  },
  modal: {
    backgroundColor: Colors.PRIMARY_2,
    margin: 10,
    borderRadius: 8,
    height: '90%'
  },
  premiumbtn: {
    backgroundColor: Colors.PRIMARY_3,
    flexDirection: 'row',
    justifyContent: 'center',
    elevation: 6,
    opacity: 0.98
  },
  live_heading: {
    fontSize: 14,
    color: '#fff',
    top: 1,
    left: width * 0.02,
    fontWeight: '500'
  },
  para_text: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#fff',
    width: width * 0.7,
    paddingVertical: height * 0.012
  },
  slider: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: { color: 'black', fontWeight: '500', fontSize: 15, },
  timeline_title: {
    color: 'black', fontWeight: '500', fontSize: 16,
    alignSelf: 'center',
  },
  quiz_img: {
    height: width * 0.4,
    width: '100%',
    borderRadius: 20
  },
  sub_title: { color: 'gray', fontSize: 13, fontWeight: '500', padding: 3 },
  timeline_year: {
    color: Colors.LIGHT_BG, fontSize: 13, fontWeight: '500', padding: 3,
    alignSelf: 'center',
  },
  rating: {
    color: Colors.PRIMARY_2, fontSize: 13, fontWeight: '500', padding: 3,
    alignSelf: 'center'
  },
  quiz_card: { backgroundColor: '#fff' },
  news_card: {
    width: width * 0.62,
    marginRight: width * 0.025
  },
  timeline_img: {
    height: height * 0.12,
    width: height * 0.12,
    borderWidth: 2.5,
    borderColor: '#fff',
    borderRadius: 70,
  },
  timeline_section: {
    paddingRight: width * 0.04,
  },
  placeholderStyle: {
    color: 'gray',
    fontSize: 14.5,
  },
  selectedTextStyle: {
    color: 'black',
    fontSize: 14.5,
  },
  inputSearchStyle: {
    color: 'gray'
  },
  labelStyle: {
    fontSize: 14,
    color: 'gray'
  },
  itemTextStyle: {
    color: 'gray',
    fontSize: 14.5
  },
  iconStyle: {
    color: 'gray'
  },
});