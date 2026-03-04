import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput, ScrollView } from 'react-native';

export default function App() {
  const [ocorrencia, setOcorrencia] = useState('');
  const [Pin, setPin] = useState('');
  const [Cromo, setCromo] = useState('');
  const [Niquel, setNiquel] = useState('');
  const [PesoTotal, setPesoTotal] = useState('');

  function calculaMetais() {
    const valorCromo = parseFloat(Cromo.replace(',', '.')) || 0;
    const valorNiquel = parseFloat(Niquel.replace(',', '.')) || 0;
    const total = valorCromo + valorNiquel;
    setPesoTotal(total.toFixed(2));
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      <Text style={styles.titulo}>Tech Alloy</Text>
      <Text style={styles.subtitulo}>Controle de Produção</Text>

      <Text style={styles.label}>Relatório de Ocorrências</Text>
      <TextInput 
        placeholder='Digite a ocorrência'
        value={ocorrencia}
        onChangeText={setOcorrencia}
        style={styles.input}
      /> 

      <Text style={styles.label}>PIN de Segurança</Text>
      <TextInput 
        placeholder='Digite seu PIN'
        value={Pin}
        onChangeText={setPin}
        secureTextEntry={true}
        style={styles.input}
      /> 

      <View style={styles.botao}>
        <Button
          title="ENVIAR OCORRÊNCIA"
          color="#d9534f"
        />
      </View>

      <Text style={styles.section}>Cálculo de Metais</Text>

      <Text style={styles.label}>Carga de Cromo (kg)</Text>
      <TextInput 
        placeholder='0,00'
        value={Cromo}
        onChangeText={setCromo}
        keyboardType="numeric"
        style={styles.input}
      /> 

      <Text style={styles.label}>Carga de Níquel (kg)</Text>
      <TextInput 
        placeholder='0,00'
        value={Niquel}
        onChangeText={setNiquel}
        keyboardType="numeric"
        style={styles.input}
      /> 

      <View style={styles.botao}>
        <Button
          title="CALCULAR TOTAL"
          color="#5cb85c"
          onPress={calculaMetais}
        />
      </View>

      <Text style={styles.resultado}>
        Peso Total: {PesoTotal ? `${PesoTotal} kg` : '0.00 kg'}
      </Text>

      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f2f2f2',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 30,
  },
  subtitulo: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#555',
  },
  section: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  label: {
    fontWeight: '600',
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginTop: 5,
  },
  botao: {
    marginTop: 15,
  },
  resultado: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  }
});