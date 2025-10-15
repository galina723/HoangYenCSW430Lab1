import { useState } from 'react';
import { Alert, View, Text, TextInput, Button } from 'react-native';
import { styles } from '../styles/styles';

const MinOfThree = () => {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [min, setMin] = useState<number | null>(null);

  const handleFindMin = () => {
    const n1 = parseFloat(a);
    const n2 = parseFloat(b);
    const n3 = parseFloat(c);
    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
      Alert.alert('Error', 'Please enter valid numbers');
      return;
    }
    setMin(Math.min(n1, n2, n3));
  };

  return (
    <View style={styles.box}>
      <Text style={styles.title}>3. Minimum of 3 Numbers</Text>
      <TextInput
        placeholder="Number 1"
        style={styles.input}
        keyboardType="numeric"
        value={a}
        onChangeText={setA}
      />
      <TextInput
        placeholder="Number 2"
        style={styles.input}
        keyboardType="numeric"
        value={b}
        onChangeText={setB}
      />
      <TextInput
        placeholder="Number 3"
        style={styles.input}
        keyboardType="numeric"
        value={c}
        onChangeText={setC}
      />
      <Button title="Find Min" onPress={handleFindMin} />
      {min !== null && <Text style={styles.result}>Min: {min}</Text>}
    </View>
  );
};

export default MinOfThree;
