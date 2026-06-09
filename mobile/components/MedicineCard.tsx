import { View, Text, StyleSheet } from "react-native";
import { Medicine } from "../types/medicine";

type Props = {
  medicine: Medicine;
};

export default function MedicineCard({ medicine }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{medicine.name}</Text>
      <Text style={styles.detail}>{medicine.dosage}</Text>
      <Text style={styles.detail}>{medicine.time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    gap: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
  },
  detail: {
    fontSize: 14,
    color: "#6B7280",
  },
});
