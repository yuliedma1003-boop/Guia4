import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// Usuario "quemado" para prueba
const USUARIO_VALIDO = {
  correo: 'admin@sena.edu.co',
  password: '123456',
};

const loginSchema = yup.object().shape({
  correo: yup
    .string()
    .email('Formato de correo inválido')
    .required('El correo es obligatorio'),
  password: yup
    .string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .required('La contraseña es obligatoria'),
});

export default function Login({ onLoginExitoso }) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: { correo: '', password: '' },
  });

  const onSubmit = (data) => {
    console.log('Login onSubmit:', data);
    if (
      data.correo === USUARIO_VALIDO.correo &&
      data.password === USUARIO_VALIDO.password
    ) {
      if (typeof onLoginExitoso === 'function') {
        console.log('Llamando onLoginExitoso()');
        onLoginExitoso();
      } else {
        console.warn('onLoginExitoso no es una función o no fue pasada como prop');
        Alert.alert('Navegación', 'onLoginExitoso no está disponible.');
      }
    } else {
      console.log('Credenciales inválidas');
      Alert.alert(
        'Error de Autenticación',
        `Credenciales incorrectas.\n\nPrueba con:\nCorreo: ${USUARIO_VALIDO.correo}\nClave: ${USUARIO_VALIDO.password}`
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.card}>
          <Text style={styles.titulo}>Iniciar Sesión</Text>
          <Text style={styles.subtitulo}>ADSO - Guía 4 Formularios</Text>

          {/* Campo Correo */}
          <Text style={styles.label}>Correo electrónico</Text>
          <Controller
            control={control}
            name="correo"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.correo && styles.inputError]}
                placeholder="admin@sena.edu.co"
                keyboardType="email-address"
                autoCapitalize="none"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
          {errors.correo && (
            <Text style={styles.errorText}>{errors.correo.message}</Text>
          )}

          {/* Campo Contraseña */}
          <Text style={styles.label}>Contraseña</Text>
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.password && styles.inputError]}
                placeholder="••••••••"
                secureTextEntry={true}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
          {errors.password && (
            <Text style={styles.errorText}>{errors.password.message}</Text>
          )}

          {/* Botón Ingresar */}
          <TouchableOpacity
            style={styles.boton}
            onPress={handleSubmit(onSubmit)}
          >
            <Text style={styles.textoBoton}>Ingresar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f8' },
  scrollContainer: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#00324D', textAlign: 'center' },
  subtitulo: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginTop: 10, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  inputError: { borderColor: '#d9534f' },
  errorText: { color: '#d9534f', fontSize: 12, marginTop: 4 },
  boton: {
    backgroundColor: '#39A900',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  textoBoton: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});