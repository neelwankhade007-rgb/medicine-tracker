import { View, Text, FlatList, StyleSheet, Pressable, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { useMedicines } from "../../hooks/useMedicines";
import MedicineCard from "../../components/MedicineCard";

export default function HomeScreen() {
  const { medicines, loading, error } = useMedicines();

  return (
    <View style={styles.container}>
      <FlatList
        data={medicines}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <MedicineCard medicine={item} />}
        ListHeaderComponent={
          <Text style={styles.title}>Today's Medicines</Text>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            {loading ? (
              <ActivityIndicator size="small" color="#2563EB" />
            ) : error ? (
              <Text style={styles.errorText}>{error}</Text>
            ) : (
              <Text style={styles.emptyText}>No medicines added yet.</Text>
            )}
          </View>
        }
      />

      {/* Floating Add Button */}
      <Pressable
        style={styles.fab}
        onPress={() => router.push("/medicine/add")}
      >
        <Text style={styles.fabText}>+ Add Medicine</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  list: {
    padding: 20,
    gap: 12,
    paddingBottom: 100, // room for FAB
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  empty: {
    marginTop: 60,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 15,
    color: "#9CA3AF",
  },
  errorText: {
    fontSize: 15,
    color: "#EF4444",
    textAlign: "center",
  },
  fab: {
    position: "absolute",
    bottom: 24,
    left: 20,
    right: 20,
    backgroundColor: "#2563EB",
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  fabText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});