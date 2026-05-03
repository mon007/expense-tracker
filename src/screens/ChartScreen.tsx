import React from 'react';
import { Dimensions, Text, View } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { useExpense } from '../context/ExpenseContext';

type ChartItem = {
  name: string;
  amount: number;
  color: string;
  legendFontColor: string;
  legendFontSize: number;
};

export default function ChartScreen() {
  const { expenses } = useExpense();

  const categoryData: Record<string, number> = {};

  expenses.forEach((item: any) => {
    if (!categoryData[item.category]) {
      categoryData[item.category] = 0;
    }
    categoryData[item.category] += item.amount;
  });

  const colors = ['#ff6384', '#36a2eb', '#ffce56', '#4bc0c0', '#9966ff'];

  const chartData: ChartItem[] = Object.keys(categoryData).map(
    (key, index) => ({
      name: key,
      amount: categoryData[key],
      color: colors[index % colors.length],
      legendFontColor: '#000',
      legendFontSize: 12,
    })
  );

  if (chartData.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>No data to display</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, alignItems: 'center', paddingTop: 40 }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>
        Expenses by Category
      </Text>

      <PieChart
        data={chartData}
        width={Dimensions.get('window').width}
        height={220}
        chartConfig={{
          color: () => `#000`,
        }}
        accessor="amount"
        backgroundColor="transparent"
        paddingLeft="15"
        absolute
      />
    </View>
  );
}