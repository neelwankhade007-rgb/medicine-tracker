import { View, Text, Pressable } from "react-native";
import { router } from "expo-router";

export default function LandingScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Text style={{ fontSize: 32 }}>
        💊 MediTrack
      </Text>

      <Pressable
        onPress={() => router.replace("/(tabs)")}
        style={{
          marginTop: 20,
          backgroundColor: "#2563EB",
          padding: 12,
          borderRadius: 10,
        }}
      >
        <Text style={{ color: "white" }}>
          Get Started
        </Text>
      </Pressable>
    </View>
  );
}