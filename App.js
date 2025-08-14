import React, { useState, useEffect } from "react";
import { SafeAreaView, StyleSheet, View, Image, Text } from "react-native";
import { Provider as PaperProvider, Appbar } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import CityList from "./components/CityList";
import CityFormDialog from "./components/CityFormDialog";
import { getWeather } from "./api";

export default function App() {
  const [cities, setCities] = useState([]);
  const [isDialogVisible, setDialogVisible] = useState(false);

  useEffect(() => {
    loadCities();
  }, []);

  const loadCities = async () => {
    try {
      const savedCities = await AsyncStorage.getItem("cities");
      if (savedCities) setCities(JSON.parse(savedCities));
    } catch (error) {
      console.error("Error loading cities:", error);
    }
  };

  const saveCities = async (newCities) => {
    try {
      await AsyncStorage.setItem("cities", JSON.stringify(newCities));
      setCities(newCities);
    } catch (error) {
      console.error("Error saving cities:", error);
    }
  };

  const addCity = async (cityName) => {
    try {
      const weatherData = await getWeather(cityName);
      const newCity = { ...weatherData };
      const updatedCities = [...cities, newCity];
      saveCities(updatedCities);
    } catch (error) {
      alert("City not found. Please try again!");
    }
  };

  const deleteCity = (cityName) => {
    const updatedCities = cities.filter((city) => city.name !== cityName);
    saveCities(updatedCities);
  };

  return (
    <PaperProvider>
      <SafeAreaView style={styles.container}>
        {/* App Bar with Weather Icon and "+" Button */}
        <Appbar.Header>
          <Appbar.Content
            title={
              <View style={styles.headerContainer}>
                <Image
                  source={{ uri: "https://img.icons8.com/ios/50/000000/partly-cloudy-day.png" }}
                  style={styles.weatherIcon}
                />
                <Text style={styles.headerTitle}>Weather Forecast</Text>
              </View>
            }
          />
          <Appbar.Action icon="plus" onPress={() => setDialogVisible(true)} />
        </Appbar.Header>

        <CityList cities={cities} onDeleteCity={deleteCity} />
        <CityFormDialog
          visible={isDialogVisible}
          onClose={() => setDialogVisible(false)}
          onAddCity={addCity}
        />
      </SafeAreaView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start", 
  },
  weatherIcon: {
    width: 24,
    height: 24,
    marginRight: 8, 
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "black", 
    textAlign: "left", 
  },
});
