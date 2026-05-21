
import { StyleSheet, Text, View, Button } from "react-native";

import { useRoute } from "@react-navigation/native";

import {useNavigation} from '@react-navigation/native';

export default function Home() {
  const route = useRoute();
  const { user } = route.params;
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem vindo</Text>

      <Text style={styles.subtitle}>Olá, {user}!</Text>

      <Button title="Sair" onPress={() => navigation.navigate("Login")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 30,
    color: "#666",
  },
});
