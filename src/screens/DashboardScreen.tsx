import React from 'react';
import { Dimensions, FlatList, Text, View } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { useExpense } from '../context/ExpenseContext';

type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
};

export default function DashboardScreen() {
  const { expenses } = useExpense();

  const total = expenses.reduce((sum: number, item: Expense) => sum + item.amount, 0);

  // Last 5 expenses
  const recentExpenses = expenses.slice(0, 5);

  // Category grouping
  const categoryData: Record<string, number> = {};
  expenses.forEach((item: Expense) => {
    if (!categoryData[item.category]) categoryData[item.category] = 0;
    categoryData[item.category] += item.amount;
  });

  const colors = ['#ff6384', '#36a2eb', '#ffce56', '#4bc0c0', '#9966ff'];

  const chartData = Object.keys(categoryData).map((key, index) => ({
    name: key,
    amount: categoryData[key],
    color: colors[index % colors.length],
    legendFontColor: '#000',
    legendFontSize: 12,
  }));

  return (
    <View style={{ flex: 1, padding: 20 }}>
      
      {/* 💰 Total Section */}
      <View
        style={{
          backgroundColor: '#007bff',
          padding: 20,
          borderRadius: 15,
          marginBottom: 20,
        }}
      >
        <Text style={{ color: '#fff', fontSize: 16 }}>Total Spent</Text>
        <Text style={{ color: '#fff', fontSize: 28, fontWeight: 'bold' }}>
          ₹ {total}
        </Text>
      </View>

      {/* 📊 Chart Preview */}
      {chartData.length > 0 && (
        <PieChart
          data={chartData}
          width={Dimensions.get('window').width - 40}
          height={180}
          chartConfig={{ color: () => '#000' }}
          accessor="amount"
          backgroundColor="transparent"
          paddingLeft="10"
          absolute
        />
      )}

      {/* 📋 Recent Expenses */}
      <Text style={{ fontSize: 18, marginTop: 20, marginBottom: 10 }}>
        Recent Expenses
      </Text>

      <FlatList
        data={recentExpenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: '#f5f5f5',
              padding: 12,
              borderRadius: 10,
              marginBottom: 8,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <Text>
              {item.title} ({item.category})
            </Text>
            <Text style={{ fontWeight: 'bold' }}>₹{item.amount}</Text>
          </View>
        )}
      />
    </View>
  );
}