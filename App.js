import { useEffect, useState } from "react";

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  Pressable,
} from "react-native";

import axios from "axios";

export default function App() {
  const [simpsons, setSimpsons] = useState([]);

  async function fechProducts() {
    try {
      const response = await axios.get(
        "https://thesimpsonsapi.com/api/characters",
      );
      setSimpsons(response.data.results);
      console.log(response.data.results);
      console.log(response.data);
    } catch (error) {
      console.log("Erro ao achar personagem!");
    }
  }

  useEffect(() => {
    fechProducts();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>The Simpsons</Text>
      <FlatList
        data={simpsons}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => console.log("Clicou")}
            style={({ pressed }) => [
              styles.card,
              {
                backgroundColor: pressed ? "#e6e2d8" : "#f5f1e6",
                opacity: pressed ? 0.9 : 1,
                transform: [{ scale: pressed ? 0.97 : 1 }],
                elevation: 8,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.25,
                shadowRadius: 6,
              },
            ]}
          >
            <View style={styles.card}>
              <Image
                source={{
                  uri: `https://cdn.thesimpsonsapi.com/500${item.portrait_path}`,
                }}
                style={{ width: 120, height: 120, marginBottom: 15 }}
              />
              <Text style={styles.nome}>{item.name}</Text>
              <Text style={styles.idade}>{item.age}</Text>
              <Text style={styles.frase}>{item.phrases[1]}"</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff200ff",
  },

  title: {
    fontSize: 35,
    fontWeight: "bold",
    fontStyle: "italic",
    marginBottom: 20,
    textAlign: "center",
  },

  card: {
    backgroundColor: "#f5f1e6",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#f1c40f",
  },

  nome: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#b36b00",
    textAlign: "center",
  },

  idade: {
    marginTop: 15,
    fontSize: 18,
    fontWeight: "bold",
  },

  frase: {
    marginTop: 10,
    fontSize: 18,
    fontStyle: "italic",
    color: "#d18a00",
    textAlign: "center",
  },
});
