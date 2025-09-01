import { Stack } from "expo-router";
import React, { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

export default function CounterScreen() {
  // Estados (requisito: useState)
  const [count, setCount] = useState<number>(0);
  const [isDark, setIsDark] = useState<boolean>(false);

  // Para que el número grande escale en pantallas pequeñas
  const { width } = useWindowDimensions();
  // font grande, pero limitada para que no rompa en pantallas chicas
  const bigFontSize = Math.max(28, Math.min(92, Math.floor(width * 0.18)));

  // Tema actual (colores)
  const theme = isDark ? darkTheme : lightTheme;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      {}
      <Stack.Screen options={{ title: "Contador" }} />

      <View style={styles.screen}>
        {/* Card / Contenedor que cambia con el tema */}
        <View style={[styles.card, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
          <Text style={[styles.counterText, { color: theme.text, fontSize: bigFontSize }]}>
            {count}
          </Text>
        </View>

        {/* Botonera */}
        <View style={styles.row}>
          <Pressable
            onPress={() => setCount(c => c + 1)}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: theme.button },
              pressed && styles.pressed,
            ]}
            accessibilityLabel="+1"
            accessibilityHint="Incrementa el contador en 1"
          >
            <Text style={[styles.buttonText, { color: theme.buttonText }]}>+1</Text>
          </Pressable>

          <Pressable
            onPress={() => setCount(0)}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: theme.button },
              pressed && styles.pressed,
            ]}
            accessibilityLabel="Reset"
            accessibilityHint="Vuelve el contador a cero"
          >
            <Text style={[styles.buttonText, { color: theme.buttonText }]}>Reset</Text>
          </Pressable>

          <Pressable
            onPress={() => setIsDark(d => !d)}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: theme.button },
              pressed && styles.pressed,
            ]}
            accessibilityLabel="Toggle tema"
            accessibilityHint="Alterna entre tema oscuro y claro"
          >
            <Text style={[styles.buttonText, { color: theme.buttonText }]}>
              {isDark ? "Claro" : "Oscuro"}
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}


const lightTheme = {
  background: "#F7F7FB",
  text: "#0B1220",
  card: "#FFFFFF",
  button: "#E9EDF2",
  buttonText: "#0B1220",
  shadow: "#000",
};

const darkTheme = {
  background: "#0B1220",
  text: "#F7FAFD",
  card: "#0F1724",
  button: "#1F2937",
  buttonText: "#F7FAFD",
  shadow: "#000",
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  screen: {
    flex: 1,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  
  card: {
    width: "100%",
    maxWidth: 560,
    paddingVertical: 28,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
 
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },

  counterText: {
    fontWeight: "800",
    textAlign: "center",
    lineHeight: 1.05 * 92, 
  },

 
  row: {
    flexDirection: "row",
    width: "100%",
    marginTop: 20,
    justifyContent: "space-between",
  },
  button: {
    flex: 1, 
    minWidth: 72, 
    marginHorizontal: 6,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.75,
  },
  buttonText: {
    fontWeight: "700",
    fontSize: 16,
  },
});
