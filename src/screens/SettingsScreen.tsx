// src/screens/SettingsScreen.js
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Linking,
} from "react-native";
import colors from "../utils/colors";
import { SafeAreaView } from "react-native-safe-area-context";
import LinearGradient from "react-native-linear-gradient";
import { useAppContext } from "../context/AppContext";

const SettingsScreen = () => {
  const { resetDate } = useAppContext();

  const handlePolicyPress = () => {
    Linking.openURL("https://strategy-app.xyz/pointscenter-policy");
  };

  const handleReset = () => {
    Alert.alert(
      "Reset Progress",
      "All data will be deleted. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            await resetDate();
            Alert.alert("Success", "Progress reset");
          },
        },
      ],
    );
  };

  return (
    <LinearGradient colors={[colors.bg, colors.bg]} style={styles.container}>
      <View style={styles.blobTop} />
      <View style={styles.blobBottom} />
      <SafeAreaView style={styles.safe}>
        <Text style={styles.title}>Settings</Text>

        <View style={styles.content}>
          <TouchableOpacity
            style={styles.buttonPolicy}
            onPress={handlePolicyPress}
          >
            <Text style={styles.buttonText}>Privacy Policy</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={handleReset}>
            <Text style={styles.buttonText}>Reset All Progress</Text>
          </TouchableOpacity>

          <Text style={styles.note}>
            Version App: 1.0.0
          </Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.text,
    padding: 20,
  },
  content: {
    padding: 20,
    marginTop: 20,
  },
  button: {
    backgroundColor: colors.shadow,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginBottom: 16,
  },
  buttonPolicy: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginBottom: 16,
  },
  buttonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: "600",
  },
  note: {
    fontSize: 14,
    color: colors.text,
    textAlign: "center",
  },
  blobTop: {
    position: "absolute",
    top: -100,
    right: -40,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#B0B32533",
  },
  blobBottom: {
    position: "absolute",
    bottom: -130,
    left: -50,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "#3A8F5A22",
  },
});

export default SettingsScreen;
