import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { useNavigation, useFocusEffect } from "@react-navigation/native";

const AnimalList = ({ route }) => {
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState({});
  const navigation = useNavigation();

  const fetchData = async () => {
    try {
      setLoading(true);
      const querySnapshot = await getDocs(collection(db, "animal_world"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setAnimals(data);
    } catch (error) {
      console.error("❌ เกิดข้อผิดพลาด:", error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      // ตรวจสอบว่า route.params?.updatedAnimal มีค่าหรือไม่
      if (route.params?.updatedAnimal) {
        const updatedAnimal = route.params.updatedAnimal;
        setAnimals((prevAnimals) =>
          prevAnimals.map((animal) =>
            animal.id === updatedAnimal.id
              ? { ...animal, ...updatedAnimal } // อัปเดตข้อมูลของสัตว์ที่แก้ไข
              : animal
          )
        );

        // รีเซ็ตค่า updatedAnimal หลังจากอัปเดตข้อมูลเสร็จ
        navigation.setParams({ updatedAnimal: null });
      } else {
        // รีเฟรชข้อมูลใหม่จาก Firebase ทุกครั้ง
        fetchData();
      }
    }, [route.params?.updatedAnimal]) // เมื่อ updatedAnimal มีการเปลี่ยนแปลงหรือกลับมาหน้านี้
  );

  const toggleExpand = (index) => {
    setExpanded((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  if (loading) {
    return (
      <ActivityIndicator size="large" color="#88c999" style={styles.loading} />
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={animals}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name || "ไม่ระบุ"}</Text>
            <Text>น้ำหนักเฉลี่ย: {item.average_weight || 0} กิโลกรัม</Text>
            <Text>มีขน: {item.has_fur ? "✅ ใช่" : "❌ ไม่มี"}</Text>
            <Text>สี: {item.color || "ไม่ระบุ"}</Text>
            <Text>
              ถิ่นอาศัย: {item.habitat?.country || "ไม่ระบุ"},{" "}
              {item.habitat?.continent || "ไม่ระบุ"}
            </Text>
            <Text>
              วันที่ค้นพบ:{" "}
              {item.discovery_date ? item.discovery_date : "ไม่ทราบ"}
            </Text>
            {item.images && (
              <Image source={{ uri: item.images }} style={styles.image} />
            )}
            <TouchableOpacity
              onPress={() => toggleExpand(index)}
              style={styles.toggleButton}
            >
              <Text style={styles.toggleButtonText}>
                {expanded[index] ? "ซ่อนข้อมูล" : "ดูข้อมูลเพิ่มเติม"}
              </Text>
            </TouchableOpacity>
            {expanded[index] && (
              <View style={styles.combinedContainer}>
                <Text style={styles.combinedTitle}>📦 ข้อมูลรวม</Text>
                <Text>🔹 ชื่อ: {item.name || "ไม่ระบุ"}</Text>
                <Text>
                  🔹 น้ำหนักเฉลี่ย: {item.average_weight || 0} กิโลกรัม
                </Text>
                <Text>🔹 มีขน: {item.has_fur ? "✅ ใช่" : "❌ ไม่"}</Text>
                <Text>🔹 ประเทศ: {item.habitat?.country || "ไม่ระบุ"}</Text>
                <Text>🔹 ทวีป: {item.habitat?.continent || "ไม่ระบุ"}</Text>
                <Text>🔹 วันที่ค้นพบ: {item.discovery_date || "ไม่ทราบ"}</Text>
              </View>
            )}
            <TouchableOpacity
              style={styles.editButton}
              onPress={() =>
                navigation.navigate("EditAnimal", { animal: item })
              }
            >
              <Text style={styles.editButtonText}>✏️ แก้ไข</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#b2dfdb",
    paddingBottom: 80,
  },
  loading: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    backgroundColor: "#d4edda",
    padding: 15,
    marginBottom: 10,
    borderRadius: 15,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    width: 430,
    alignSelf: "center",
    maxWidth: "95%",
  },
  name: { fontSize: 16, fontWeight: "bold", color: "#1b5e20" },
  image: {
    width: "100%",
    height: undefined,
    aspectRatio: 16 / 9,
    borderRadius: 10,
    resizeMode: "cover",
  },
  toggleButton: {
    marginTop: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#81c784",
    borderRadius: 4,
    alignItems: "center",
  },
  toggleButtonText: { color: "white", fontWeight: "bold" },
  combinedContainer: {
    marginTop: 8,
    padding: 12,
    backgroundColor: "#dcedc8",
    borderRadius: 10,
  },
  combinedTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#2c5e1a",
  },
  editButton: {
    marginTop: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#ffcc80",
    borderRadius: 4,
    alignItems: "center",
  },
  editButtonText: { color: "#6d4c41", fontWeight: "bold" },
});

export default AnimalList;
