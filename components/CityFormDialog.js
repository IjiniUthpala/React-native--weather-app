import React, { useState } from "react";
import { Dialog, TextInput, Button } from "react-native-paper";

export default function CityFormDialog({ visible, onClose, onAddCity }) {
  const [cityName, setCityName] = useState("");

  const handleAddCity = () => {
    onAddCity(cityName);
    setCityName("");
    onClose();
  };

  return (
    <Dialog visible={visible} onDismiss={onClose}>
      <Dialog.Title>Add a new city</Dialog.Title>
      <Dialog.Content>
        <TextInput
          label="City"
          value={cityName}
          onChangeText={setCityName}
        />
      </Dialog.Content>
      <Dialog.Actions>
        <Button onPress={onClose}>Close</Button>
        <Button onPress={handleAddCity}>Add</Button>
      </Dialog.Actions>
    </Dialog>
  );
}
