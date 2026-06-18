import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, Image } from 'react-native';
import { styles } from './Style';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleLogin = () => {
  if (!email || !password) {
    Alert.alert("Error", "Todos los campos son obligatorios");
    return;
  }
  if (!email.includes("@")) {
    Alert.alert("Error", "Correo inválido");
    return;
  }
  navigation.navigate('Screen1', { email });
  };
  return (
  <View style={styles.container}>
  <Image source={require('../../assets/logo.png')} style={styles.logo}/>
  <Text style={styles.title}>Iniciar Sesión</Text>
  <TextInput placeholder="Correo electrónico" style={styles.input} onChangeText={setEmail} value={email}/>
  <TextInput placeholder="Contraseña" secureTextEntry style={styles.input} onChangeText={setPassword} value={password}/>
  <Button title="Ingresar" onPress={handleLogin} />
  </View>
);

}

