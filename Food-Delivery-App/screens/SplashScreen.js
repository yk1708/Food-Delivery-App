import React, { useEffect, useState, useRef } from 'react';
import { StyleSheet, View, Text, Image, Dimensions, Animated } from 'react-native';
export const device = Dimensions.get('window');

export default function SplashScreen({ navigation }) {
  const [logoLoaded, setLogoLoaded] = useState(false);

  // Animated value for fade-in
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Navigate to Home after 3 seconds
    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  // Trigger fade-in animation for tree and text after logo loads
  useEffect(() => {
    if (logoLoaded) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000, // fade duration
        delay: 1000,    // delay before animation starts
        useNativeDriver: true, // required for opacity animation
      }).start();
    }
  }, [logoLoaded, fadeAnim]);

  return (
    <View style={splashStyles.container}>
      {/* Logo */}
      <Image
        source={require('../assets/images/logo.png')}
        style={splashStyles.logoImage}
        onLoad={() => setLogoLoaded(true)}
      />

      {/* Animated tree and text */}
      {logoLoaded && (
        <Animated.View style={[splashStyles.animatedContainer, { opacity: fadeAnim }]}>
          <Text style={splashStyles.msgText}> From Kitchen to Doorstep, Your Food is Just a Tap Away! </Text>
          <Image
            source={require('../assets/images/tree.png')}
            style={splashStyles.treeImage}
          />
        </Animated.View>
      )}
    </View>
  );
}

const splashStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ED7014',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoImage: {
    width: device.width * 0.8,
    height: device.height * 0.4,
    resizeMode: 'contain',
    marginTop: 80,
  },
  treeImage: {
    width: device.width * 0.4,
    height: device.height * 0.14,
    resizeMode: 'contain',
    marginTop: 20,
  },
msgText: {
  textAlign: 'center',
  color: '#ffffffff',   // dark black color
  fontSize: 20,       // slightly bigger
  fontWeight: '600',  // optional, makes text a bit bolder
  marginBottom: 10,
},
  animatedContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    marginTop: 20,
  },
});
