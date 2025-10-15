import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { styles } from '../styles/styles';

const SumFirstLastDigit = () => {
  const [number, setNumber] = useState('');
  const [result, setResult] = useState<any>(null);

  const handleCalculate = () => {
    if (!number) return;
    const numStr = number.toString();
    const first = parseInt(numStr[0], 10);
    const last = parseInt(numStr[numStr.length - 1], 10);
    setResult(first + last);
  };

  return (
    <View style={styles.box}>
      <Text style={styles.title}>2. Sum First & Last Digit</Text>
      <TextInput
        placeholder="Enter a number"
        style={styles.input}
        keyboardType="numeric"
        value={number}
        onChangeText={setNumber}
      />
      <Button title="Calculate" onPress={handleCalculate} />
      {result !== null && <Text style={styles.result}>Result: {result}</Text>}
    </View>
  );
};

export default SumFirstLastDigit;
