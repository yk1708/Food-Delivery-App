import React from 'react';
import { View, Text, Image, StyleSheet, Animated, Dimensions } from 'react-native';
const device = Dimensions.get('window');


export default function LoginScreen() {
  return (
    <View style={loginStyles.container}>
      <Image
        source={require('../assets/images/login.png')}
        style={loginStyles.cover}
        // onLoad={() => setLogoLoaded(true)}
      />

    <Animated.ScrollView
      bounces={false}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode={"on-drag"} // or "interactive" based on preference
      contentContainerStyle={loginStyles.bottomContainer}
    >
      <CustomText fontfamily="Okra-Bold" variant="h2" style={loginStyles.title}>
        India's #1 Food Delivery App
      </CustomText>
    </Animated.ScrollView>

    </View>
  );
}
export const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5', // default background color
  },
  cover: {
    width: '100%',
    height: device.height * 0.4,
    resizeMode: 'cover',
    borderBottomEndRadius: 30,
    borderBottomStartRadius: 30,
  },
  bottomContainer: {
    width: '100%',
    justifyContent: 'center',
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  title: {
    textAlign: 'center',
    marginHorizontal: 20,
    fontSize: 18, // optional default
    fontWeight: 'bold',
  },
  breakerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10, // note: gap works only on newer RN versions
    overflow: 'hidden',
    width: '100%',
    marginTop: 20,
    marginBottom: 10,
  },
  horizontalLine: {
    height: 1,
    width: '100%',
    position: 'absolute',
    backgroundColor: '#ccc', // default border color
    zIndex: -1,
  },
  breakerText: {
    opacity: 0.8,
    backgroundColor: '#F5F5F5', // same as container background
    paddingHorizontal: 10,
    fontSize: 12,
    color: '#333',
  },
  buttonContainer: {
    backgroundColor: '#ED7014', // default primary color
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: 45,
    marginVertical: 5,
    borderRadius: 8, // default md border radius
  },
  footer: {
    position: 'absolute',
    bottom: 26,
    alignSelf: 'center',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerTextContainer: {
    flexDirection: 'row',
    gap: 10, // note: gap support depends on RN version
    alignItems: 'center',
    marginTop: 5,
  },
  footerText: {
    textDecorationLine: 'underline',
    fontSize: 10,
    color: '#333',
  },
});
