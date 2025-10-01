import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';

export default function HomeScreen() {
  const [numero1, setNumero1] = useState('');
  const [numero2, setNumero2] = useState('');
  const [resultado, setResultado] = useState('Resultado:');

  const handleSomar = () => calcular('+');
  const handleSubtrair = () => calcular('-');
  const handleMultiplicar = () => calcular('*');
  const handleDividir = () => calcular('/');

  const calcular = (operacao: string) => {
    const n1 = parseFloat(numero1);
    const n2 = parseFloat(numero2);

    if (isNaN(n1) || isNaN(n2)) {
      Alert.alert('Erro', 'Digite números válidos!');
      return;
    }

    let res;
    switch (operacao) {
      case '+': res = n1 + n2; break;
      case '-': res = n1 - n2; break;
      case '*': res = n1 * n2; break;
      case '/': 
        if (n2 === 0) {
          Alert.alert('Erro', 'Não é possível dividir por zero!');
          return;
        }
        res = n1 / n2;
        break;
      default: return;
    }

    setResultado(`Resultado: ${res}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora Simples m React Native</Text>

      <TextInput
        style={styles.input}
        placeholder="Número 1"
        keyboardType="numeric"
        value={numero1}
        onChangeText={setNumero1}
      />
      <TextInput
        style={styles.input}
        placeholder="Número 2"
        keyboardType="numeric"
        value={numero2}
        onChangeText={setNumero2}
      />

      <View style={styles.buttonsContainer}>
        <View style={styles.buttonWrapper}>
          <Button title="Somar" onPress={handleSomar} color="#4CAF50" />
        </View>
        <View style={styles.buttonWrapper}>
          <Button title="Subtrair" onPress={handleSubtrair} color="#F44336" />
        </View>
        <View style={styles.buttonWrapper}>
          <Button title="Multiplicar" onPress={handleMultiplicar} color="#2196F3" />
        </View>
        <View style={styles.buttonWrapper}>
          <Button title="Dividir" onPress={handleDividir} color="#FF9800" />
        </View>
      </View>

      <View style={styles.resultContainer}>
        <Text style={styles.resultText}>{resultado}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    backgroundColor: '#333',
    color: '#fff',
    fontSize: 20,
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
    textAlign: 'center',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 5,
  },
  resultContainer: {
    backgroundColor: '#000',
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
  },
  resultText: {
    fontSize: 32,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
});
