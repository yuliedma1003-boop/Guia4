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
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// Esquema Yup con 10 campos solicitados
const registroSchema = yup.object().shape({
  nombre: yup.string().required('El nombre es obligatorio').min(3, 'Mínimo 3 letras'),
  apellido: yup.string().required('El apellido es obligatorio').min(3, 'Mínimo 3 letras'),
  documento: yup.string().required('El documento es obligatorio').min(6, 'Documento inválido'),
  telefono: yup.string().required('El teléfono es obligatorio').min(7, 'Mínimo 7 dígitos'),
  direccion: yup.string().required('La dirección es obligatoria'),
  ciudad: yup.string().required('La ciudad es obligatoria'),
  correo: yup.string().email('Formato de e-mail inválido').required('El correo es obligatorio'),
  password: yup.string().min(6, 'La contraseña debe tener al menos 6 caracteres').required('Requerido'),
  edad: yup
    .number()
    .typeError('Debe ser un número')
    .required('La edad es obligatoria')
    .min(18, 'Debes ser mayor de 18 años'),
  profesion: yup.string().required('La profesión/ocupación es obligatoria'),
});

export default function Registro({ onRegistroExitoso }) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registroSchema),
    defaultValues: {
      nombre: '',
      apellido: '',
      documento: '',
      telefono: '',
      direccion: '',
      ciudad: '',
      correo: '',
      password: '',
      edad: '',
      profesion: '',
    },
  });

  const onSubmit = (data) => {
    console.log('Datos de Registro:', data);
    onRegistroExitoso();
  };

  // Helper para renderizar cada TextInput de forma repetitiva y limpia
  const renderInput = (name, label, placeholder, options = {}) => (
    <View style={styles.fieldContainer} key={name}>
      <Text style={styles.label}>{label}</Text>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[styles.input, errors[name] && styles.inputError]}
            placeholder={placeholder}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value ? String(value) : ''}
            {...options}
          />
        )}
      />
      {errors[name] && (
        <Text style={styles.errorText}>{errors[name].message}</Text>
      )}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.card}>
          <Text style={styles.titulo}>Formulario de Registro</Text>
          <Text style={styles.subtitulo}>Ingresa tus 10 datos personales</Text>

          {/* 10 Campos Solicitados */}
          {renderInput('nombre', '1. Nombres', 'Ej. Yulied Marcela')}
          {renderInput('apellido', '2. Apellidos', 'Ej. Lopez Ramirez')}
          {renderInput('documento', '3. Número de Documento', 'Ej. 1053325772', { keyboardType: 'numeric' })}
          {renderInput('telefono', '4. Teléfono / Celular', 'Ej. 3108823270', { keyboardType: 'phone-pad' })}
          {renderInput('direccion', '5. Dirección', 'Ej. Calle 77a #68-04')}
          {renderInput('ciudad', '6. Ciudad', 'Ej. Bogotá')}
          {renderInput('correo', '7. Correo electrónico', 'correo@ejemplo.com', { keyboardType: 'email-address', autoCapitalize: 'none' })}
          {renderInput('password', '8. Contraseña', '••••••••', { secureTextEntry: true })}
          {renderInput('edad', '9. Edad', 'Ej. 21', { keyboardType: 'numeric' })}
          {renderInput('profesion', '10. Profesión / Ocupación', 'Ej. Desarrollador de Software')}

          <TouchableOpacity
            style={styles.boton}
            onPress={handleSubmit(onSubmit)}
          >
            <Text style={styles.textoBoton}>Registrarse</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f8' },
  scrollContainer: { flexGrow: 1, padding: 20 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  titulo: { fontSize: 22, fontWeight: 'bold', color: '#00324D', textAlign: 'center' },
  subtitulo: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 15 },
  fieldContainer: { marginBottom: 10 },
  label: { fontSize: 13, fontWeight: '600', color: '#333', marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 15,
    backgroundColor: '#fafafa',
  },
  inputError: { borderColor: '#d9534f' },
  errorText: { color: '#d9534f', fontSize: 11, marginTop: 2 },
  boton: {
    backgroundColor: '#39A900',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  textoBoton: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
