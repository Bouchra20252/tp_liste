import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";

// data reptresente props
const NameList = ({ data }) => {
  return ( 
    <FlatList //list type the easiest
      data={data} //data represente la liste des nomms
      keyExtractor={(item, index) => index.toString()} //
      renderItem={({ item }) => ( 
        <Text style={styles.nameItem}>• {item}</Text>
      )}
    />
  );
};
//main functionn
export default function App() {
  const [name, setName] = useState(""); //usestate poue stocker le nom  saisi
  const [names, setNames] = useState([]); 

  const addName = () => {
    if (name.trim() !== "") {
      setNames([...names, name]);
      setName(""); // clear input
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}> Liste des Noms</Text>
      <TextInput
        style={styles.input}
        placeholder="Entrez un nom..."
        value={name}
        onChangeText={setName}
      />
      <Button title="Ajouter le nom" onPress={addName} />
      <NameList data={names} />
    </View>
  );
}

// Simple styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: "#e7ddddff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  nameItem: {
    fontSize: 18,
    paddingVertical: 5,
  },
});
