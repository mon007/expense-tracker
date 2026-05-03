import { Stack } from 'expo-router';
import { ExpenseProvider } from '../context/ExpenseContext';


export default function RootLayout() {
  return (
    <ExpenseProvider>
      <Stack
        screenOptions={{
          headerShown: true,
          headerTitle: 'Expense Tracker',
        }}
      />
    </ExpenseProvider>
  );
}
