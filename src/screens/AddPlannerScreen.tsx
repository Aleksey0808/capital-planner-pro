import React, { useMemo, useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from "@react-navigation/native";
import { useAppContext } from "../context/AppContext";
import { SafeAreaView } from "react-native-safe-area-context";
import LinearGradient from "react-native-linear-gradient";
import colors from "../utils/colors";
import colorOptions from "../data/colorOptions";
import { format } from 'date-fns';
import Header from "../components/Header";

const AddPlannerScreen = () => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const { addPlanner } = useAppContext();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedColor, setSelectedColor] = useState(colorOptions[0].solidColor);
  const formattedDate = format(selectedDate, "dd.MM.yyyy");

  const isDisabled = useMemo(() => {
    return name.trim().length === 0 || description.trim().length === 0;
  }, [description, name]);

  const handleSave = () => {

    if (!description && !name && !selectedDate && !selectedColor) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    addPlanner({
      name: name.trim(),
      color: selectedColor,
      description: description.trim(),
      date: formattedDate,
      status: false
    });

    setName("");
    setDescription("");
    setSelectedDate(new Date());
    Alert.alert("Saved", "Planner created");
    navigation.goBack();
  };

  const handleDateChange = (event: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === "android") {
      setShowDatePicker(false);
    }
    if (event.type === "set" && date) {
      setSelectedDate(date);
    }
  };

  return (
    <LinearGradient colors={[colors.bg, colors.bg2]} style={styles.container}>

      <Header navigation={navigation} title={'Add planner'} />
      <SafeAreaView style={styles.container}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Planner name"
          placeholderTextColor={colors.textMuted}
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, { height: 100 }]}
          placeholder="1000"
          placeholderTextColor={colors.textMuted}
          value={description}
          onChangeText={setDescription}
          multiline
          textAlignVertical="top"
        />

        <Text style={styles.label}>Date</Text>
        <TouchableOpacity
          style={styles.dateButton}
          activeOpacity={0.85}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={styles.dateButtonText}>
            {selectedDate.toLocaleDateString()}
          </Text>
        </TouchableOpacity>

        {showDatePicker ? (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={handleDateChange}
          />
        ) : null}

        <View style={styles.block}>
          <Text style={styles.label}>Choose Color</Text>

          <View style={styles.gridColors}>
            {colorOptions.map((c) => {
              const isSelected = c.solidColor === selectedColor;
              // console.log('c', c)
              return (
                <TouchableOpacity
                  key={c.name}
                  onPress={() => setSelectedColor(c.solidColor)}
                  style={[
                    styles.colorCell,
                    { backgroundColor: c.solidColor },
                    isSelected ? styles.colorCellActive : null,
                  ]}
                  activeOpacity={0.9}
                >
                  {isSelected ? (
                    <View style={styles.colorCheckWrap}>
                      {/* <Image source={HEADER_ICONS.check} style={styles.colorCheckIcon} /> */}
                    </View>
                  ) : null}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <TouchableOpacity
          style={[styles.button, isDisabled && styles.buttonDisabled]}
          onPress={handleSave}
          disabled={isDisabled}
        >
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  safe: {
    flex: 1,
  },
  title: {
    color: colors.white,
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 24,
  },
  label: {
    color: colors.textMuted,
    fontSize: 14,
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg2,
    color: colors.white,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  dateButton: {
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg2,
    paddingHorizontal: 14,
    justifyContent: "center",
    marginBottom: 16,
  },
  dateButtonText: {
    color: colors.white,
    fontSize: 16,
  },
  block: {
    marginBottom: 16,
  },
  gridColors: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
  },
  colorCell: {
    width: 55,
    height: 55,
    aspectRatio: 1,
    borderRadius: 14,
    borderWidth: 3,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  colorCellActive: {
    borderColor: colors.text,
  },
  colorCheckWrap: {
    flex: 1,
    // backgroundColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorCheckIcon: {
    width: 18,
    height: 18,
    tintColor: colors.text,
  },
  button: {
    marginTop: "auto",
    marginBottom: 20,
    height: 52,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDisabled: {
    opacity: 0.55,
  },
  buttonText: {
    color: colors.textDark,
    fontSize: 16,
    fontWeight: "700",
  },
});

export default AddPlannerScreen;
