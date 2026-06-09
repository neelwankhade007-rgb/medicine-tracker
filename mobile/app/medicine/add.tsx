import { useState } from "react";
import { View, Text, TextInput, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { createMedicine } from "../../api/medicineApi";
import { appendMedicine } from "../../store/medicines";
import PrimaryButton from "../../components/PrimaryButton";

export default function AddMedicineScreen() {
  const [name, setName] = useState("");
  const [dosage, setDosage] = useState("");
  const [time, setTime] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!name.trim() || !dosage.trim() || !time.trim()) {
      Alert.alert("Missing fields", "Please fill in all fields before saving.");
      return;
    }

    setSaving(true);
    try {
      const saved = await createMedicine({
        name: name.trim(),
        dosage: dosage.trim(),
        time: time.trim(),
      });
      appendMedicine(saved); // update store so Home re-renders immediately
      router.back();
    } catch (e) {
      Alert.alert("Error", "Could not save medicine. Check your connection.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Medicine</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Medicine Name"
          value={name}
          onChangeText={setName}
          editable={!saving}
        />
        <TextInput
          style={styles.input}
          placeholder="Dosage (e.g. 500mg)"
          value={dosage}
          onChangeText={setDosage}
          editable={!saving}
        />
        <TextInput
          style={styles.input}
          placeholder="Time (e.g. 08:00 AM)"
          value={time}
          onChangeText={setTime}
          editable={!saving}
        />
      </View>

      {saving ? (
        <ActivityIndicator size="small" color="#2563EB" />
      ) : (
        <PrimaryButton label="Save" onPress={handleSave} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    padding: 20,
    gap: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },
  form: {
    gap: 12,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    padding: 14,
    fontSize: 15,
    color: "#111827",
  },
});