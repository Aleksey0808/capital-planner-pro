// src/components/ModalPlanner.js
import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Image,
} from "react-native";
import colors from "../utils/colors";

interface Planner {
  id: string;
  name: string;
  color: string | null;
  description: string;
  date: string;
  status: boolean;
  createdAt: string;
}

interface Props {
  visible: boolean;
  onClose: () => void;
  onSave: () => void;
  onChangeName: (text: string) => void;
  onChangeText: (text: string) => void;
  handleDeletePlanner: () => void;
  planner: Planner;
  value: string;
  description: string;
}

const ModalPlanner = ({
  visible,
  onClose,
  onSave,
  value,
  description,
  planner,
  onChangeName,
  onChangeText,
  handleDeletePlanner,
}: Props) => {

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.content}>
          <View
            style={{
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <View style={styles.wrapper}>
              <TouchableOpacity onPress={onClose}>
                <Image style={styles.icon} source={require("../../assets/icons/close.png")} />
              </TouchableOpacity>
              <TouchableOpacity onPress={handleDeletePlanner}>
                <Image style={styles.icon} source={require("../../assets/icons/delete.png")} />
              </TouchableOpacity>
            </View>

            <Text style={styles.title}>Updates: {planner.name}</Text>
          </View>
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={onChangeName}
            placeholder="Category name"
            placeholderTextColor={colors.textMuted}
            autoFocus
          />
          <TextInput
            style={[styles.input, { height: 100 }]}
            value={description}
            onChangeText={onChangeText}
            placeholder="Category name"
            placeholderTextColor={colors.textMuted}
            autoFocus
            multiline
            textAlignVertical="top"
          />
          <View style={styles.buttons}>
            <TouchableOpacity style={styles.save} onPress={onSave}>
              <Text style={styles.btnText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "#2c2c2ce0",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 24,
    width: "80%",
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: "100%",
    marginBottom: 10
  },
  title: {
    fontSize: 20,
    fontWeight: "bold", color: colors.text
  },
  input: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 12,
    padding: 12,
    color: colors.text,
    fontSize: 16,
    marginBottom: 20,
  },
  buttons: { flexDirection: "row", justifyContent: "space-between" },
  cancel: {
    backgroundColor: colors.surfaceAlt,
    padding: 12,
    borderRadius: 12,
    flex: 1,
    marginRight: 8,
  },
  save: {
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 12,
    flex: 1,
    marginLeft: 8,
  },
  btnText: { color: colors.textDark, textAlign: "center", fontWeight: "600" },
  icon: {
    height: 25,
    width: 25
  },
});

export default ModalPlanner;
