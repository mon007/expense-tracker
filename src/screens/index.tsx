import { useRouter } from 'expo-router';
import { Button, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useExpense } from '../context/ExpenseContext';

export default function HomeScreen() {
  const { expenses, deleteExpense } = useExpense();
  const router = useRouter();

  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);

  const getCategoryEmoji = (category: string | undefined) => {
    const emojis: Record<string, string> = {
      food: '🍔',
      travel: '🚗',
      utilities: '💡',
      shopping: '🛍️',
      entertainment: '🎬',
      other: '💸',
    };
    return emojis[(category || 'other').toLowerCase()] || '💸';
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Total Expenses</Text>
      <Text style={styles.totalAmount}>₹ {totalExpenses}</Text>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.expenseCard}>
            <View style={styles.expenseContent}>
              <Text style={styles.expenseTitle}>
                {getCategoryEmoji(item.category)} {item.title}
              </Text>
              <Text style={styles.expenseCategory}>{item.category || 'Other'}</Text>
              <Text style={styles.expenseDate}>
                {item.date ? new Date(item.date).toLocaleDateString() : 'No date'}
              </Text>
            </View>
            <View style={styles.expenseRight}>
              <Text style={styles.expenseAmount}>₹{item.amount}</Text>
              <TouchableOpacity
                onPress={() => deleteExpense(item.id)}
                style={styles.deleteButton}
              >
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No expenses yet. Add one to get started!</Text>
        }
      />

      <TouchableOpacity
        onPress={() => router.push('/add-expense')}
        style={styles.floatingButton}
      >
        <Text style={styles.floatingButtonText}>+</Text>
      </TouchableOpacity>
      <Button
  title="View Charts"
 onPress={() => router.push('/DashboardScreen')}
/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
  },
  totalAmount: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#007bff',
  },
  expenseCard: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  expenseContent: {
    flex: 1,
  },
  expenseTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  expenseCategory: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  expenseDate: {
    fontSize: 11,
    color: '#999',
    marginTop: 4,
  },
  expenseRight: {
    alignItems: 'flex-end',
  },
  expenseAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  deleteButton: {
    backgroundColor: '#ff4444',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  deleteText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#999',
    fontSize: 16,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: '#007bff',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  floatingButtonText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
});

