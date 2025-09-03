import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import useFetchUser from "../hooks/useFetchUser";

const AddUser = ({ navigation }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingUser, setEditingUser] = useState(null); // Nuevo estado para el usuario recibido

  const {
    nombre,
    edad,
    correo,
    setNombre,
    setEdad,
    setCorreo,
    handleGuardar,
    cleanState,
  } = useFetchUser();

  const route = useRoute();

  useEffect(() => {
    const userFromParams = route.params?.user;

    if (userFromParams) {
      console.log("✅ Usuario recibido:", userFromParams);
      setNombre(userFromParams.nombre || "");
      setEdad(String(userFromParams.edad || ""));
      setCorreo(userFromParams.correo || "");
      setEditingUser(userFromParams);
      setIsEditing(true);
    } else {
      console.log("⚠️ No se recibió el usuario desde la navegación");
      setEditingUser(null);
      setIsEditing(false);
    }
  }, [route.params]);

  const irShowUser = () => {
    navigation.navigate("ShowUser");
  };

  const cleanForm = () => {
    cleanState();
    setEditingUser(null);
    setIsEditing(false);
    irShowUser();
  };

  const handleSaveform = () => {
    handleGuardar(editingUser);
    setIsEditing(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        {isEditing ? "Editar Usuario" : "Agregar Usuario"}
      </Text>
      <Text style={styles.subtitle}>
        {isEditing
          ? "Modifica la información del usuario seleccionado"
          : "Ingresa la información del nuevo usuario"}
      </Text>

      <View style={styles.formCard}>
        <TextInput
          style={styles.input}
          placeholder="Nombre"
          value={nombre}
          onChangeText={setNombre}
          placeholderTextColor="#64748B"
        />
        <TextInput
          style={styles.input}
          placeholder="Edad"
          value={edad}
          onChangeText={setEdad}
          keyboardType="numeric"
          placeholderTextColor="#64748B"
        />
        <TextInput
          style={styles.input}
          placeholder="Correo"
          value={correo}
          onChangeText={setCorreo}
          keyboardType="email-address"
          placeholderTextColor="#64748B"
        />

        <TouchableOpacity style={styles.button} onPress={handleSaveform}>
          <Text style={styles.buttonText}>
            {isEditing ? "Editar" : "Guardar"}
          </Text>
        </TouchableOpacity>

        {isEditing && (
          <TouchableOpacity
            style={[
              styles.button,
              { backgroundColor: "#EF4444", marginTop: 10 },
            ]}
            onPress={cleanForm}
          >
            <Text style={styles.buttonText}>Cancelar</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#0F172A",
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 34,
    fontWeight: "900",
    color: "#F8FAFC",
    marginBottom: 12,
    textAlign: "center",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 18,
    color: "#94A3B8",
    textAlign: "center",
    marginBottom: 30,
    fontWeight: "500",
    lineHeight: 24,
  },
  formCard: {
    width: "100%",
    backgroundColor: "#1E293B",
    borderRadius: 24,
    padding: 28,
    elevation: 12,
    shadowColor: "#00D4FF",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    borderWidth: 2,
    borderColor: "#334155",
  },
  input: {
    borderWidth: 2,
    borderColor: "#475569",
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    backgroundColor: "#334155",
    color: "#F1F5F9",
    fontSize: 17,
    fontWeight: "500",
    shadowColor: "#00D4FF",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  button: {
    backgroundColor: "#00D4FF",
    paddingVertical: 18,
    borderRadius: 16,
    marginTop: 12,
    shadowColor: "#00D4FF",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    alignItems: "center",
    elevation: 8,
    borderWidth: 2,
    borderColor: "#38BDF8",
  },
  buttonText: {
    color: "#0F172A",
    fontWeight: "800",
    fontSize: 18,
    letterSpacing: -0.3,
  },
});
 //movil prueba
export default AddUser;