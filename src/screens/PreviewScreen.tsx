import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
} from "react-native";
import * as Updates from "expo-updates";
import LoadingDots from "react-native-loading-dots";
import colors from "../utils/colors";
import LinearGradient from "react-native-linear-gradient";

interface Props {
  navigation: any;
}

const PreviewScreen = ({ navigation }: Props) => {
  async function updatetext() {
    const res = await Updates.checkForUpdateAsync();
    if (res.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  }

  useEffect(() => {
    updatetext();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate("Welcome");
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <LinearGradient colors={[colors.bg, colors.bg2]} style={styles.container}>
      <Image
        style={{ marginTop: 400 }}
        source={require("../../assets/schedule.png")}
      />
      <View style={styles.wrapper}>
        <Text style={{ fontSize: 26, color: "#ffffff", marginBottom: 40 }}>
          Loading...
        </Text>
        <View style={styles.wrapperDots}>
          <LoadingDots
            dots={5}
            gap={4}
            colors={["#000000", "#1f1f1f", "#292929", "#383838", "#555555"]}
            borderRadius={6}
          />
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  wrapper: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: "auto",
    marginBottom: 60,
  },
  wrapperDots: {
    backgroundColor: colors.overlay,
    padding: 20,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: colors.white,
  },
});

export default PreviewScreen;
