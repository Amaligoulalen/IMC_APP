import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [poids, setPoids] = useState('');
  const [taille, setTaille] = useState('');
  const [imc, setImc] = useState(null);
  const [category, setCategory] = useState('');

  const calculateIMC = () => {
    const weight = parseFloat(poids);
    const height = parseFloat(taille) / 100; // Convert cm to meters

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
      alert('Veuillez entrer des valeurs valides');
      return;
    }

    const bmi = weight / (height * height);
    
    // BMI category
    let cat = '';
    if (bmi < 18.5) cat = 'Maigreur';
    else if (bmi < 25) cat = 'Normal';
    else if (bmi < 30) cat = 'Surpoids';
    else if (bmi < 40) cat = 'Obésité Modérée';
    else cat = 'Obésité Sévère';

    setImc(bmi.toFixed(2));
    setCategory(cat);
  };

  const getImageSource = () => {
    if (!category) return null;
    
    switch(category) {
      case 'Maigreur':
        return require('./assets/maigre.png');
      case 'Normal':
        return require('./assets/normal.png');
      case 'Surpoids':
        return require('./assets/surpoids.png');
      case 'Obésité Modérée':
        return require('./assets/obese.png');
      case 'Obésité Sévère':
        return require('./assets/t_obese.png');
      default:
        return null;
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>IMC For Il-Master BDCC 1</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.subtitle}>Calculer votre IMC ?</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Poids</Text>
            <TextInput
              style={styles.input}
              placeholder="Entrez votre poids"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={poids}
              onChangeText={setPoids}
            />
            <Text style={styles.unit}>Kg</Text>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Taille</Text>
            <TextInput
              style={styles.input}
              placeholder="Entrez votre taille"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={taille}
              onChangeText={setTaille}
            />
            <Text style={styles.unit}>Cm</Text>
          </View>

          <TouchableOpacity style={styles.button} onPress={calculateIMC}>
            <Text style={styles.buttonText}>Calculer IMC</Text>
          </TouchableOpacity>

          {imc && (
            <View style={styles.resultContainer}>
              <Text style={styles.resultText}>Votre IMC est: {imc}</Text>
              <Text style={styles.categoryText}>{category}</Text>
              {getImageSource() && (
                <Image 
                  source={getImageSource()} 
                  style={styles.bodyImage}
                  resizeMode="contain"
                />
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  header: {
    backgroundColor: '#5b4d8f',
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  content: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  subtitle: {
    fontSize: 16,
    color: '#f4b942',
    textAlign: 'center',
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 5,
  },
  label: {
    fontSize: 18,
    fontWeight: '500',
    width: 80,
    color: '#333',
  },
  input: {
    flex: 1,
    fontSize: 16,
    padding: 10,
    color: '#333',
  },
  unit: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333',
    marginLeft: 10,
  },
  button: {
    backgroundColor: '#5b4d8f',
    padding: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  resultText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  categoryText: {
    fontSize: 18,
    color: '#5b4d8f',
    fontWeight: '600',
    marginBottom: 20,
  },
  bodyImage: {
    width: 120,
    height: 200,
    marginTop: 10,
  },
});