import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";
import { Alert } from "react-native"; //เพิ่ม Alert

export const deleteAnimal = async (animalId, navigation) => {
  if (!animalId) {
    console.error("ไม่พบ animalId");
    Alert.alert("เกิดข้อผิดพลาด", "ไม่พบข้อมูลสัตว์");
    return;
  }

  console.log("กำลังลบ Animal ID:", animalId);

  try {
    console.log("ส่งคำสั่ง deleteDoc ไปที่ Firestore...");
    await deleteDoc(doc(db, "animal_world", animalId));
    console.log("ลบสำเร็จ");

    Alert.alert("สำเร็จ", "ลบข้อมูลสัตว์เรียบร้อยแล้ว");
    navigation.goBack();
  } catch (error) {
    console.error("เกิดข้อผิดพลาดในการลบ:", error);
    Alert.alert("เกิดข้อผิดพลาด", error.message || "ไม่สามารถลบข้อมูลได้");
  }
};
