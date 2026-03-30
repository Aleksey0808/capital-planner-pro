// src/components/Header.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import colors from "../utils/colors";

type NavigationProp = any;

interface Props {
  navigation: NavigationProp;
  title: string
}

const Header = ({ navigation, title }: Props) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{ marginRight: 20 }}
      >
        <Image style={styles.icon} source={require("../../assets/icons/back.png")} />
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    zIndex: 999,
    marginTop: 40,
    marginBottom: -60
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.text,
  },
  icon: {
    height: 25,
    width: 25,
    tintColor: colors.white
  }
});

export default Header;
