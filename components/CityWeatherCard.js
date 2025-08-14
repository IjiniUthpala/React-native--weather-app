import React from "react";
import { Card, Button, Text } from "react-native-paper";
import { StyleSheet, View, Image } from "react-native";

export default function CityWeatherCard({ city, onDelete }) {
  // Convert timestamp to readable format
  const formattedDate = city.timestamp
    ? new Date(city.timestamp).toLocaleString("en-GB", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "Unknown Date";

  
  const roundTemperature = (temp) => (temp === 1 ? 1 : Math.round(temp));

  return (
    <Card style={styles.card}>
      <Card.Content>
        {/* Header Row: City Name, Weather Icon, and Temperature */}
        <View style={styles.headerRow}>
          <View style={styles.cityRow}>
            <Text style={styles.cityName}>{city.name}</Text>
            <Image source={{ uri: city.icon }} style={styles.icon} />
          </View>
          <Text style={styles.temp}>{roundTemperature(city.temp)}°C</Text>
        </View>

        {/* Loaded Date & Time */}
        <Text style={styles.timestamp}>{formattedDate}</Text>

        {/* Weather Details (Two Columns) */}
        <View style={styles.infoContainer}>
          <View style={styles.column}>
            <Text style={styles.infoText}>Wind dir: {city.wind_dir}°</Text>
            <Text style={styles.infoText}>Wind: {city.wind_speed} kph</Text>
            <Text style={styles.infoText}>Visibility: {city.visibility} km</Text>
            <Text style={styles.infoText}>Pressure: {city.pressure} hPa</Text>
          </View>
          <View style={styles.column}>
            <Text style={styles.infoText}>Feels like: {roundTemperature(city.feels_like)}°C</Text>
            <Text style={styles.infoText}>Wind gust: {city.wind_gust} kph</Text>
            <Text style={styles.infoText}>Humidity: {city.humidity}%</Text>
            <Text style={styles.infoText}>Precipitation: {city.precipitation} mm/h</Text>
          </View>
        </View>
      </Card.Content>

      {/* Remove Button  */}
      <Card.Actions style={styles.buttonContainer}>
        <Button
          mode="text" 
          onPress={onDelete}
          textColor="#673AB7"
          labelStyle={styles.removeButtonText}
        >
          Remove
        </Button>
      </Card.Actions>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 10,
    borderRadius: 10,
    elevation: 0, 
    backgroundColor: "#f1e8ff",
    borderWidth: 0, 
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cityRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  cityName: {
    fontSize: 18,
    fontWeight: "bold",
    marginRight: 8, 
  },
  icon: {
    width: 40,
    height: 40,
  },
  temp: {
    fontSize: 22,
    fontWeight: "bold",
  },
  timestamp: {
    fontSize: 12,
    color: "gray",
    marginBottom: 8,
  },
  infoContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  column: {
    flex: 1,
  },
  infoText: {
    fontSize: 14,
    marginBottom: 2,
  },
  buttonContainer: {
    justifyContent: "center", 
    alignItems: "center",
  },
  removeButtonText: {
    fontSize: 16, 
    fontWeight: "bold",
  },
});
