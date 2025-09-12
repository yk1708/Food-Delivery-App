import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  findNodeHandle,
  Platform,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import BreakerText from "../component/ui/breakerText";
import Ionicons from "react-native-vector-icons/Ionicons";
import CustomPopup from "../component/ui/CustomPopup";

const device = Dimensions.get("window");

export default function LoginScreen({ navigation }) {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Popup states
  const [popupVisible, setPopupVisible] = useState(false);
  const [popupTitle, setPopupTitle] = useState("");
  const [popupMessage, setPopupMessage] = useState("");

  // refs
  const keyboardRef = useRef(null);
  const phoneRef = useRef(null);
  const passwordRef = useRef(null);
  const lastFocusedRef = useRef(null);

  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", () => {
      if (lastFocusedRef.current) {
        scrollToInput(lastFocusedRef.current);
      }
    });

    return () => {
      showSub.remove();
    };
  }, []);

  const scrollToInput = (inputRef) => {
    try {
      const node = findNodeHandle(inputRef.current);
      if (node && keyboardRef.current?.scrollToFocusedInput) {
        keyboardRef.current.scrollToFocusedInput(node);
      }
    } catch (e) {
      console.log("scrollToFocusedInput failed", e);
    }
  };

  const handleFocus = (ref) => {
    lastFocusedRef.current = ref;
    scrollToInput(ref);
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAwareScrollView
        ref={keyboardRef}
        style={{ flex: 1, backgroundColor: "#F5F5F5" }}
        contentContainerStyle={styles.scrollContainer}
        extraScrollHeight={Platform.OS === "ios" ? 80 : 100}
        enableOnAndroid={true}
        enableAutomaticScroll={true}
        keyboardOpeningTime={0}
        keyboardShouldPersistTaps="handled"
        resetScrollToCoords={{ x: 0, y: 0 }}
      >
        <View style={loginStyles.container}>
          {/* Top Cover Image */}
          <Image
            source={require("../assets/images/login.png")}
            style={loginStyles.cover}
          />

          {/* White bottom container */}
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
                  ref={phoneRef}
                  style={loginStyles.input}
                  placeholder="Enter your number"
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                  returnKeyType="next"
                  onFocus={() => handleFocus(phoneRef)}
                  onSubmitEditing={() => {
                    passwordRef.current?.focus();
                    handleFocus(passwordRef);
                  }}
                  blurOnSubmit={false}
                  maxLength={10} //limit to 10 digits
                />
              </View>

              {/* Password Input */}
              <View style={loginStyles.passwordWrapper}>
                <TextInput
                  ref={passwordRef}
                  style={loginStyles.passwordInput}
                  placeholder="Password"
                  secureTextEntry={!showPassword}
                  keyboardType="numeric"
                  value={password}
                  onChangeText={setPassword}
                  returnKeyType="done"
                  onFocus={() => handleFocus(passwordRef)}
                  onSubmitEditing={Keyboard.dismiss}
                  maxLength={8} // 🔹 limit to 8 digits
                  blurOnSubmit={true}
                />
                <TouchableOpacity onPress={togglePassword}>
                  <Ionicons
                    name={showPassword ? "eye" : "eye-off"}
                    size={22}
                    color="gray"
                  />
                </TouchableOpacity>
              </View>
            </View>
            {/* Continue Button */}
            <TouchableOpacity
              style={loginStyles.continueButton}
              onPress={() => {
                if (!/^\d{10}$/.test(phone)) {
                  setPopupTitle("Invalid Number");
                  setPopupMessage(
                    "Please enter a valid 10-digit phone number."
                  );
                  setPopupVisible(true);
                  return;
                }
                if (!/^\d{8}$/.test(password)) {
                  setPopupTitle("Invalid Password");
                  setPopupMessage("Password must be exactly 8 digits long.");
                  setPopupVisible(true);
                  return;
                }
                if (showPassword) {
                  setPopupTitle("Security Alert");
                  setPopupMessage(
                    "Please hide your password before continuing."
                  );
                  setPopupVisible(true);
                  setShowPassword(false); // force hide password
                  return;
                }
                // ✅ If valid → navigate
                navigation.replace("MainApp");
              }}
            >
              <Text style={loginStyles.continueText}>Continue</Text>
            </TouchableOpacity>

            {/* Social Login Buttons */}
            <View style={loginStyles.socialContainer}>
              <TouchableOpacity style={loginStyles.socialButton}>
                <Image
                  source={require("../assets/icons/google.png")}
                  style={loginStyles.socialLogo}
                />
                <Text style={loginStyles.socialText}>Continue with Google</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Fills remaining space with white */}
          <View style={styles.flexibleWhite} />
        </View>
        {/* 👇 Custom Popup */}
        <CustomPopup
          visible={popupVisible}
          title={popupTitle}
          message={popupMessage}
          onClose={() => setPopupVisible(false)}
        />
      </KeyboardAwareScrollView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  flexibleWhite: {
    flex: 1,
    backgroundColor: "#fff",
  },
});

export const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  cover: {
    width: "100%",
    height: device.height * 0.4,
    resizeMode: "cover",
    borderBottomEndRadius: 30,
    borderBottomStartRadius: 30,
  },
  bottomContainer: {
    width: "100%",
    justifyContent: "center",
    backgroundColor: "#fff",
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  title: {
    textAlign: "center",
    marginHorizontal: 20,
    fontSize: 24,
    fontWeight: "bold",
  },
  inputContainer: {
    width: "100%",
    marginTop: 20,
    gap: 15,
  },
  phoneInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 50,
    backgroundColor: "#fff",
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
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 50,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  continueButton: {
    width: "100%",
    height: 50,
    borderRadius: 8,
    backgroundColor: "#FF6B00", // Orange background
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  continueText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  socialContainer: {
    width: "100%",
    marginTop: 30,
    gap: 10,
  },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    height: 50,
    borderRadius: 8,
    backgroundColor: "#fff",
    justifyContent: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  socialLogo: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
  socialText: {
    fontSize: 16,
    color: "#000",
  },
  passwordWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 50,
    backgroundColor: "#fff",
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
  },
});
