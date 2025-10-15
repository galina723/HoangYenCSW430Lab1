import { useState } from 'react';
import { Alert, View, Text, TextInput, Button } from 'react-native';
import { styles } from '../styles/styles';

const HailstoneSequence = () => {
  const [n, setN] = useState('');
  const [sequence, setSequence] = useState<number[]>([]);

  const generateHailstone = () => {
    let num = parseInt(n, 10);
    if (isNaN(num) || num <= 0) {
      Alert.alert('Error', 'Please enter a positive number');
      return;
    }
    const seq = [];
    while (num !== 1) {
      seq.push(num);
      if (num % 2 === 0) {
        num = num / 2;
      } else {
        num = num * 3 + 1;
      }
    }
    seq.push(1);
    setSequence(seq);
  };

  return (
    <View style={styles.box}>
      <Text style={styles.title}>4. Hailstone Sequence</Text>
      <TextInput
        placeholder="Enter n (n > 0)"
        style={styles.input}
        keyboardType="numeric"
        value={n}
        onChangeText={setN}
      />
      <Button title="Generate" onPress={generateHailstone} />
      {sequence.length > 0 && (
        <Text style={styles.result}>Sequence: {sequence.join(', ')}</Text>
      )}
    </View>
  );
};

export default HailstoneSequence;
