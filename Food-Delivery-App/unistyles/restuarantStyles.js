import { createStyleSheet } from "react-native-unistyles";
import { Platform } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { Colors } from "./Constants";

/* -----------------------------
   ✅ Common reusable helpers
--------------------------------*/
const shadowStyle = {
  backgroundColor: Colors.background,
  shadowOffset: { width: 1, height: 4 },
  shadowOpacity: 0.2,
  elevation: 5,
  shadowRadius: 6,
  shadowColor: Colors.border,
};

const flexRow = {
  flexDirection: "row",
  alignItems: "center",
};

const flexRowBetween = {
  ...flexRow,
  justifyContent: "space-between",
};

const flexRowGap = (gap = 8) => ({
  ...flexRow,
  gap,
});

const padding = (value = 10) => ({
  padding: value,
});

/* -----------------------------
   ✅ Restaurant Styles
--------------------------------*/
export const restaurantStyles = createStyleSheet(({ device, colors, border }) => ({
  listContainer: {
    paddingBottom: 300,
  },
  shadowBottom: {
    ...shadowStyle,
    shadowOffset: { width: 1, height: 18 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowColor: colors.dark,
  },
  card: {
    ...shadowStyle,
    borderRadius: border.lg,
    margin: 10,
    marginBottom: 25,
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowColor: colors.dark,
  },
  image: {
    borderTopLeftRadius: border.lg,
    borderTopRightRadius: border.lg,
    width: "100%",
    height: device.height * 0.3,
    resizeMode: "cover",
  },
  info: padding(10),
  name: {
    marginBottom: 5,
  },
  details: {
    opacity: 0.7,
  },
  textContainer: flexRowBetween,
  textPart: {
    width: "70%",
  },
  backToTopButton: {
    position: "absolute",
    alignSelf: "center",
    top: device.height * 0.055,
    ...flexRowGap(4),
    backgroundColor: "black",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    zIndex: 999,
  },
}));

/* -----------------------------
   ✅ Restaurant Header Styles
--------------------------------*/
export const restaurantHeaderStyles = createStyleSheet(() => ({
  headerContainer: {
    ...flexRowBetween,
    paddingVertical: 10,
    paddingHorizontal: 5,
    ...shadowStyle,
  },
  flexRowBetween,
  flexRowGap: flexRowGap(8),
  flexRow,
  title: {
    opacity: 0.5,
  },
  sortingContainer: {
    paddingVertical: 2,
    zIndex: 2,
    ...shadowStyle,
  },
  mainPadding: padding(10),
  scrollContainer: {
    backgroundColor: Colors.background,
    paddingBottom: 100,
  },
}));

/* -----------------------------
   ✅ Search Styles
--------------------------------*/
export const searchStyles = createStyleSheet(({ colors }) => ({
  container: {
    backgroundColor: colors.background,
    ...shadowStyle,
    shadowOffset: { width: 1, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    bottom: Platform.OS === "android" ? 22 : 0,
    zIndex: 22,
    shadowColor: colors.secondary,
  },
  searchInputContainer: {
    backgroundColor: "#F3F4F7",
    ...flexRowBetween,
    borderRadius: 12,
    width: "72%",
    borderWidth: 0.6,
    borderColor: colors.tertiary,
    paddingHorizontal: 10,
    ...shadowStyle,
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 14,
    shadowColor: colors.background,
  },
  textContainer: {
    width: "80%",
    paddingLeft: 10,
    height: 48,
  },
  flexRowBetween,
  padding: padding(10),
  rollingText: {
    opacity: 0.6,
  },
  flexRowGap: flexRowGap(5),
  offerContainer: {
    overflow: "hidden",
  },
  offerContent: flexRow,
  offerText: {
    color: "#fff",
    fontSize: RFValue(12),
    fontFamily: "Okra-Bold",
    marginRight: 5,
    textAlign: "center",
  },
  offerSubtitle: {
    color: "#fff",
    fontSize: RFValue(10),
    fontFamily: "Okra-Medium",
    textAlign: "center",
    marginTop: 5,
  },
  animatedCount: {
    fontSize: RFValue(12),
    color: "white",
    fontFamily: "Okra-Bold",
    margin: 0,
  },
  confetti: {
    width: "100%",
    height: 400,
    position: "absolute",
  },
}));
