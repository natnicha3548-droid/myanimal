import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AnimalList from "./components/AnimalList";
import AddAnimal from "./components/AddAnimal";
import CustomTabBar from "./components/CustomTabBar";
import EditAnimal from "./components/EditAnimal";

const Tab = createBottomTabNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{ headerShown: false }}
        tabBar={(props) => <CustomTabBar {...props} />} //ช้ CustomTabBar
      >
        <Tab.Screen name="AnimalList" component={AnimalList} />
        <Tab.Screen name="AddAnimal" component={AddAnimal} />
        <Tab.Screen name="EditAnimal" component={EditAnimal} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default App;
