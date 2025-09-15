import { createStyleSheet } from "react-native-unistyles";
import { Colors } from "./Constants";

// Reusable shadow style
const shadowStyle = {
  shadowOffset: { width: 1, height: 1 },
  shadowOpacity: 0.4,
  elevation: 5,
  shadowRadius: 4,
  shadowColor: Colors.lightText,
  borderColor: Colors.border,
  borderRadius: 10,
  backgroundColor: "#fff",
};

export const phoneStyles = createStyleSheet(({ colors, fonts }) => ({
  container: {
    gap: 10,
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 15,
  },
  countryPickerContainer: {
    ...shadowStyle,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 8,
    height: 45,
    gap: 5,
    width: "18%",
  },
  phoneInputContainer: {
    ...shadowStyle,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 8,
    width: "78%",
  },
  input: {
    height: 45,
    width: "100%",
    fontFamily: fonts.Medium,
  },
  socialContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 60,
    marginTop: 20,
  },
  iconContainer: {
    ...shadowStyle,
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background, // override default bg
  },
  gimg: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },
}));
