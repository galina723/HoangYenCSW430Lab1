import { ScrollView } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import EmployeeInfo from './components/EmployeeInfo';
import HailstoneSequence from './components/HailstoneSequence';
import MinOfThree from './components/MinOfThree';
import SumFirstLastDigit from './components/SumFirstLastDigit';
import { styles } from './styles/styles';

function App() {
  const handleUpdateEmployee = (info: any) => {
    console.log('Employee updated:', info);
  };
  return (
    <SafeAreaProvider>
      <ScrollView style={styles.container}>
        <EmployeeInfo onUpdate={handleUpdateEmployee} />
        <SumFirstLastDigit />
        <MinOfThree />
        <HailstoneSequence />
      </ScrollView>
    </SafeAreaProvider>
  );
}

export default App;
