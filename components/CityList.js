import React from "react";
import { FlatList, StyleSheet } from "react-native";
import CityWeatherCard from "./CityWeatherCard";

export default function CityList({ cities, onDeleteCity }) {
  return (
    <FlatList
      data={cities}
      keyExtractor={(item) => item.name}
      renderItem={({ item }) => (
        <CityWeatherCard city={item} onDelete={() => onDeleteCity(item.name)} />
      )}
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 10,
  },
});
