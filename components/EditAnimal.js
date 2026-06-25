import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Checkbox } from "react-native-paper";
import { db } from "../firebase";
import { doc, updateDoc } from "firebase/firestore";
import { useNavigation } from "@react-navigation/native";
import { deleteAnimal } from "./DeleteAnimal";
import { Picker } from "@react-native-picker/picker";

const EditAnimal = ({ route }) => {
  const { animal } = route.params || {};
  const navigation = useNavigation();

  const [name, setName] = useState(animal?.name || "");
  const [averageWeight, setAverageWeight] = useState(
    animal?.average_weight?.toString() || ""
  );
  const [color, setColor] = useState(animal?.color || "");
  const [country, setCountry] = useState(animal?.habitat?.country || "");
  const [continent, setContinent] = useState(animal?.habitat?.continent || "");
  const [images, setImages] = useState(animal?.images || "");
  const [hasFur, setHasFur] = useState(animal?.has_fur || false);
  const [discoveryDate, setDiscoveryDate] = useState(
    animal?.discovery_date || ""
  );

  useEffect(() => {
    if (animal) {
      setName(animal.name || "");
      setAverageWeight(animal.average_weight?.toString() || "");
      setColor(animal.color || "");
      setCountry(animal.habitat?.country || "");
      setContinent(animal.habitat?.continent || "");
      setDiscoveryDate(animal.discovery_date || null);
      setImages(animal.images || "");
      setHasFur(animal.has_fur || false);
    }
  }, [animal]);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert("ข้อผิดพลาด", "กรุณากรอกชื่อสัตว์");
      return;
    }

    try {
      const animalRef = doc(db, "animal_world", animal.id);
      await updateDoc(animalRef, {
        name,
        average_weight: parseFloat(averageWeight) || 0,
        color,
        habitat: { country, continent },
        discovery_date: discoveryDate,
        images,
        has_fur: hasFur,
      });

      Alert.alert("✅ บันทึกข้อมูลสำเร็จ!");
      navigation.goBack();
    } catch (error) {
      console.error("เกิดข้อผิดพลาด:", error);
      Alert.alert("เกิดข้อผิดพลาด", "ไม่สามารถบันทึกข้อมูลได้");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 50 }}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}> ✏️ แก้ไขข้อมูลสัตว์</Text>

        <TextInput
          style={styles.input}
          placeholder="ชื่อสัตว์"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="น้ำหนักเฉลี่ย (กก.)"
          value={averageWeight}
          onChangeText={(text) =>
            setAverageWeight(text.replace(/[^0-9.]/g, ""))
          }
          keyboardType="numeric"
        />
        <TextInput
          style={styles.input}
          placeholder="สี"
          value={color}
          onChangeText={setColor}
        />
        <TextInput
          style={styles.input}
          placeholder="URL ของรูปภาพ"
          value={images}
          onChangeText={setImages}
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
          placeholder="ประเทศ"
          value={country}
          onChangeText={setCountry}
        />
        <TextInput
          style={styles.input}
          placeholder="วันที่ค้นพบ (YYYY-MM-DD)"
          value={discoveryDate}
          onChangeText={setDiscoveryDate}
        />

        <View style={styles.switchContainer}>
          <View style={styles.checkboxRow}>
            <Checkbox
              status={hasFur ? "checked" : "unchecked"}
              onPress={() => setHasFur(true)}
            />
            <Text style={styles.label}>มีขน</Text>
          </View>
          <View style={styles.checkboxRow}>
            <Checkbox
              status={!hasFur ? "checked" : "unchecked"}
              onPress={() => setHasFur(false)}
            />
            <Text style={styles.label}>ไม่มีขน</Text>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.saveButton]}
            onPress={handleSave}
          >
            <Text style={styles.buttonText}>บันทึกการแก้ไข</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.deleteButton]}
            onPress={() => {
              if (!animal?.id) {
                Alert.alert("เกิดข้อผิดพลาด", "ไม่พบข้อมูลสัตว์");
                return;
              }
              deleteAnimal(animal.id, navigation);
            }}
          >
            <Text style={styles.buttonText}>ลบสัตว์</Text>
          </TouchableOpacity>
        </View>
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
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  button: {
    width: 150,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  saveButton: {
    backgroundColor: "#259b24",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  deleteButton: {
    backgroundColor: "#bf360c",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  switchContainer: {
    marginVertical: 10,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#f9f9f9",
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
});

export default EditAnimal;
