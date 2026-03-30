import React, { useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import colors from "../utils/colors";
import LinearGradient from "react-native-linear-gradient";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withRepeat,
  Easing,
  cancelAnimation,
} from "react-native-reanimated";
import type { NavigationProp } from "@react-navigation/native";

interface Props {
  navigation: NavigationProp<any>;
}

const WelcomeScreen = ({ navigation }: Props) => {
  const translateX = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateX.value }],
  }));

  const SWAY = 30;

  useEffect(() => {
    translateX.value = withRepeat(
      withSequence(
        withTiming(-SWAY, {
          duration: 1100,
          easing: Easing.inOut(Easing.quad),
        }),
        withTiming(SWAY, { duration: 1400, easing: Easing.inOut(Easing.quad) }),
      ),
      -1,
      true,
    );

    return () => {
      cancelAnimation(translateX);
      translateX.value = 0;
    };
  }, []);

  const handleNext = () => {
    navigation.navigate("Home");
  };

  return (
    <LinearGradient colors={[colors.bg, colors.bg2]} style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.topRow}></View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
        >
          <Text style={styles.title}>Welcome</Text>

          <Text style={styles.text}>Plan and don't forget anything</Text>
        </ScrollView>
        <View style={{ alignItems: "center", marginBottom: 80 }}>
          <Animated.Image
            source={require("../../assets/icons/calendar.png")}
            style={[animatedStyle, { width: 100, height: 100 }]}
          />
        </View>

        <TouchableOpacity
          style={styles.startButton}
          onPress={() => {
            handleNext();
          }}
          activeOpacity={0.9}
        >
          <View style={styles.startButtonInner}>
            <Text style={styles.startButtonText}>Start</Text>
          </View>
        </TouchableOpacity>
        <View style={{ height: 14 }} />
      </SafeAreaView>
    </LinearGradient>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },

  topRow: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 20,
  },

  title: {
    fontSize: 42,
    color: colors.white,
    textAlign: "center",
    marginTop: 8,
    fontWeight: "900",
    letterSpacing: 0.4,
  },

  image: {
    // width: 260,
    // height: 260,
    resizeMode: "contain",
  },

  text: {
    fontSize: 22,
    color: colors.white,
    textAlign: "center",
    lineHeight: 26,
    fontWeight: "700",
    opacity: 0.95,
    paddingHorizontal: 6,
    marginTop: 20,
  },

  startButton: {
    marginHorizontal: 22,
    borderRadius: 18,
    alignItems: "flex-end",
    marginBottom: 20,
  },

  startButtonInner: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 14,
    backgroundColor: colors.white,
    width: 120,
  },

  startButtonText: {
    color: colors.black,
    fontSize: 22,
    fontWeight: 900,
  },
});
