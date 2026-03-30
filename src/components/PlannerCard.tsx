// src/components/PlannerCard.js
import React, { useMemo } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import colors from "../utils/colors";
import { useAppContext } from '../context/AppContext';

type NavigationProp = any;

interface Planner {
  id: string;
  name: string;
  color: string | null;
  description: string;
  date: string;
  status: boolean;
  createdAt: string;
  [key: string]: any;
}

interface Props {
  navigation: NavigationProp;
  planner: Planner;
  openModal: () => void;
}

const PlannerCard = ({ planner, navigation, openModal }: Props) => {
  const { changeStatus } = useAppContext();
  // console.log(planner)

  return (
    <TouchableOpacity
      style={[styles.card, planner.color ? { borderColor: planner.color } : null]}
      onPress={openModal}
    >

      <View style={styles.content}>
        <View style={styles.wrapper}>
          <Text style={styles.title} numberOfLines={1}>
            {planner.name}
          </Text>
          <TouchableOpacity
            style={[styles.approved, { borderWidth: planner.status ? 0 : 1 }]}
            onPress={() => changeStatus(planner.id)}>
            {planner.status &&
              <Image style={{ height: 30, width: 30, }} source={require('../../assets/icons/approved.png')} />
            }
          </TouchableOpacity>
        </View>
        <View style={styles.wrapper}>
          <Text
            numberOfLines={1}
            style={styles.text}>
            {planner.description}
          </Text>
          <Text style={styles.dateText}>
            {planner.date}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderRadius: 12,
    overflow: "hidden",
    marginVertical: 8,
    borderWidth: 2,
    // borderColor: colors.border,
  },
  content: {
    flex: 1,
    padding: 12,
    justifyContent: "center",
    gap: 10
  },
  approved: {
    height: 30,
    width: 30,
    borderWidth: 1,
    borderRadius: 4,
    borderColor: colors.white,
  },
  title: {
    fontSize: 18,
    fontWeight: 600,
    color: colors.text,
    marginBottom: 8,
  },
  text: {
    fontSize: 14,
    color: colors.text,
    width: 100,
  },
  dateText: {
    fontSize: 16,
    color: colors.text,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // marginTop: 10
  }
});

export default PlannerCard;
