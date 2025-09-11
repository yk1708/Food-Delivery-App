import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  Animated, 
  Dimensions, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
  ScrollView
} from 'react-native';
import BreakerText from '../component/ui/breakerText';

const device = Dimensions.get('window');

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  return (
<TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        bounces={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View style={loginStyles.container}>
          <Image 
            source={require('../assets/images/login.png')} 
            style={loginStyles.cover} 
          />

          <View style={loginStyles.bottomContainer}>
            <Text style={loginStyles.title}>
              India's #1 Food Delivery and Dining App
            </Text>

            <BreakerText text="Log in or Sign up" />

            {/* Input Container */}
            <View style={loginStyles.inputContainer}>
              {/* Phone Input */}
              <View style={loginStyles.phoneInputWrapper}>
                <Text style={loginStyles.countryCode}>+91</Text>
                <TextInput
                  style={loginStyles.input}
                  placeholder="Enter your number"
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                />
              </View>

              {/* Password Input */}
              <TextInput
                style={loginStyles.passwordInput}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>

            {/* Social Login Buttons */}
            <View style={loginStyles.socialContainer}>
              <TouchableOpacity style={loginStyles.socialButton}>
                <Image 
                  source={require('../assets/icons/google.png')} 
                  style={loginStyles.socialLogo} 
                />
                <Text style={loginStyles.socialText}>Continue with Google</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
    </TouchableWithoutFeedback>

  );
}

export const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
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
    fontSize: 24,
    fontWeight: 'bold',
  },
  inputContainer: {
    width: '100%',
    marginTop: 20,
    gap: 15,
  },
  phoneInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 50,
    backgroundColor: '#fff',
  },
  flag: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    marginRight: 5,
  },
  countryCode: {
    fontSize: 16,
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  passwordInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 50,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  socialContainer: {
    width: '100%',
    marginTop: 30,
    gap: 10,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    borderRadius: 8,
    backgroundColor: '#fff',
    justifyContent: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  socialLogo: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  socialText: {
    fontSize: 16,
    color: '#000',
  },
});
