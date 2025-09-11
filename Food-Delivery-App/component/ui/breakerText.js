// BreakerText.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function BreakerText({ text = "" }) {
  const words = text.split(" ");

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {words.map((word, index) => (
          <Text key={index} style={styles.word}>
            {word}{" "}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginVertical: 20,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  word: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
});
