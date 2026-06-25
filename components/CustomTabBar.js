import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons"; // ✅ เพิ่มไลบรารีไอคอน

const CustomTabBar = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* ปุ่มดูข้อมูลสัตว์ */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("AnimalList")}
      >
        <Ionicons name="paw" size={24} color="white" />
        <Text style={styles.text}> ข้อมูลสัตว์</Text>
      </TouchableOpacity>

      {/* ปุ่มเพิ่มสัตว์ */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("AddAnimal")}
      >
        <Ionicons name="add-circle" size={24} color="white" />
        <Text style={styles.text}> เพิ่ม</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "green",
    paddingVertical: 15,
    position: "absolute",
    bottom: 0,
    width: "100%",
  },
  button: { flexDirection: "row", alignItems: "center", marginHorizontal: 10 },
  text: { color: "white", fontSize: 18 },
});

export default CustomTabBar;
