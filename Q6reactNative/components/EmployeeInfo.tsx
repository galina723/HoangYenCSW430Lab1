import { FC, useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import { styles } from '../styles/styles';

interface Props {
  onUpdate: (data: any) => void;
}

const EmployeeInfo: FC<Props> = props => {
  const { onUpdate } = props;

  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [occupation, setOccupation] = useState('');

  const handleUpdate = () => {
    if (fullName && age && occupation) {
      onUpdate({ fullName, age, occupation });
      Alert.alert('Success', 'Employee information updated!');
    } else {
      Alert.alert('Error', 'Please fill in all fields.');
    }
  };

  return (
    <View style={styles.box}>
      <Text style={styles.title}>1. Employee Info</Text>
      <TextInput
        placeholder="Full Name"
        style={styles.input}
        value={fullName}
        onChangeText={setFullName}
      />
      <TextInput
        placeholder="Age"
        style={styles.input}
        value={age}
        keyboardType="numeric"
        onChangeText={setAge}
      />
      <TextInput
        placeholder="Occupation"
        style={styles.input}
        value={occupation}
        onChangeText={setOccupation}
      />
      <Button title="Update" onPress={handleUpdate} />
    </View>
  );
};

export default EmployeeInfo;
