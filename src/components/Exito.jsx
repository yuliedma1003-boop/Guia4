import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Exito({ onAceptar }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.icon}>🎉</Text>
        <Text style={styles.titulo}>¡Registro Exitoso!</Text>
        <Text style={styles.mensaje}>
          Tus datos han sido validados y guardados correctamente en la aplicación.
        </Text>

        <TouchableOpacity style={styles.boton} onPress={onAceptar}>
          <Text style={styles.textoBoton}>Aceptar / OK</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 30,
    alignItems: 'center',
    elevation: 4,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  icon: { fontSize: 50, marginBottom: 15 },
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#00324D', marginBottom: 10 },
  mensaje: { fontSize: 15, color: '#555', textAlign: 'center', marginBottom: 25, lineHeight: 22 },
  boton: {
    backgroundColor: '#00324D',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  textoBoton: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});