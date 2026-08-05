import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import Login from '../components/Login';
import Registro from '../components/Registro';
import Exito from '../components/Exito';

export default function Page() {
  const [pantallaActual, setPantallaActual] = useState('login');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {pantallaActual === 'login' && (
        <Login onLoginExitoso={() => setPantallaActual('registro')} />
      )}

      {pantallaActual === 'registro' && (
        <Registro onRegistroExitoso={() => setPantallaActual('exito')} />
      )}

      {pantallaActual === 'exito' && (
        <Exito onAceptar={() => setPantallaActual('login')} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8',
  },
});