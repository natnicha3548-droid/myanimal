import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from "react-native";
import { db } from "../firebase";
import { Picker } from "@react-native-picker/picker";
import { collection, addDoc } from "firebase/firestore";
import { useNavigation } from "@react-navigation/native";
import { Checkbox } from "react-native-paper";

const AddAnimal = () => {
  const [name, setName] = useState("");
  const [averageWeight, setAverageWeight] = useState("");
  const [color, setColor] = useState("");
  const [discoveryDate, setDiscoveryDate] = useState(null);
  const [hasFur, setHasFur] = useState(false);
  const [continent, setContinent] = useState("");
  const [country, setCountry] = useState("");
  const [images, setImages] = useState("");
  const navigation = useNavigation();

  const handleAddAnimal = async () => {
    if (!name || !averageWeight || !color || !continent || !country) {
      alert("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    const combinedData = [
      name,
      parseFloat(averageWeight),
      hasFur,
      { continent, country },
      null,
    ];

    try {
      await addDoc(collection(db, "animal_world"), {
        name,
        average_weight: parseFloat(averageWeight),
        color,
        has_fur: hasFur,
        discovery_date: null,
        habitat: { continent, country },
        images,
        combined_data: combinedData,
      });

      alert("✅ เพิ่มข้อมูลสำเร็จ");
      setName("");
      setAverageWeight("");
      setColor("");
      setHasFur(false);
      setContinent("");
      setCountry("");
      setImages("");
      navigation.navigate("AnimalList");
    } catch (error) {
      console.error("❌ เพิ่มข้อมูลผิดพลาด", error);
      alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 20 }}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>📝 เพิ่มสัตว์ใหม่</Text>

        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="ชื่อสัตว์"
        />
        <TextInput
          style={styles.input}
          value={averageWeight}
          onChangeText={(text) =>
            setAverageWeight(text.replace(/[^0-9.]/g, ""))
          }
          keyboardType="numeric"
          placeholder="น้ำหนักเฉลี่ย (กก.)"
        />
        <TextInput
          style={styles.input}
          value={color}
          onChangeText={setColor}
          placeholder="สีของสัตว์"
        />

        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={continent}
            onValueChange={setContinent}
            style={styles.picker}
          >
            <Picker.Item label="ทวีปที่พบ" value="" />
            <Picker.Item label="แอฟริกา" value="แอฟริกา" />
            <Picker.Item label="เอเชีย" value="เอเชีย" />
            <Picker.Item label="ยุโรป" value="ยุโรป" />
            <Picker.Item label="อเมริกาเหนือ" value="อเมริกาเหนือ" />
            <Picker.Item label="อเมริกาใต้" value="อเมริกาใต้" />
            <Picker.Item label="โอเชียเนีย" value="โอเชียเนีย" />
            <Picker.Item label="แอนตาร์กติกา" value="แอนตาร์กติกา" />
            <Picker.Item label="ทุกทวีป" value="ทุกทวีป" />
          </Picker>
        </View>

        <TextInput
          style={styles.input}
          value={country}
          onChangeText={setCountry}
          placeholder="ประเทศที่พบ"
        />
        <TextInput
          style={styles.input}
          value={images}
          onChangeText={setImages}
          placeholder="URL ของรูปภาพ"
        />
        <TextInput
          style={styles.input}
          placeholder="วันที่ค้นพบ (YYYY-MM-DD)"
          value={discoveryDate ?? ""}
          onChangeText={(text) => setDiscoveryDate(text || null)}
        />
        <View style={styles.switchContainer}>
          <View>
            <Text style={styles.label}>มีขน</Text>
            <Checkbox
              status={hasFur ? "checked" : "unchecked"}
              onPress={() => setHasFur(true)}
            />
          </View>
          <View>
            <Text style={styles.label}>ไม่มีขน</Text>
            <Checkbox
              status={!hasFur ? "checked" : "unchecked"}
              onPress={() => setHasFur(false)}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleAddAnimal}>
          <Text style={styles.text}>เพิ่มสัตว์</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#b2dfdb",
  },
  title: {
    fontSize: 20,
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#bbb",
    borderRadius: 10,
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginVertical: 8,
    fontSize: 16,
    color: "#333",
  },
  pickerContainer: {
    marginVertical: 8,
  },
  picker: {
    borderWidth: 1,
    borderColor: "#bbb",
    borderRadius: 10,
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 16,
    color: "#333",
  },
  switchContainer: {
    flexDirection: "column",
    alignItems: "flex-start",
    padding: 10,
    borderColor: "#ddd",
    borderRadius: 12,
    backgroundColor: "#f9f9f9",
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 8,
    width: "100%",
    alignSelf: "center",
  },

  label: {
    fontSize: 18,
    color: "#444",
    fontWeight: "500",
  },
  button: {
    backgroundColor: "#259b24",
    padding: 10,
    borderRadius: 10,
    width: 150,
    alignSelf: "center",
    margin: 30,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  text: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default AddAnimal;
