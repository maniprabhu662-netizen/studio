'use client';

import * as React from 'react';
import { Pie, PieChart, Cell, Tooltip } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { transactions } from '@/lib/data';

const expenseData = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
        const existing = acc.find(item => item.name === t.category);
        if (existing) {
            existing.value += t.amount;
        } else {
            acc.push({ name: t.category, value: t.amount });
        }
        return acc;
    }, [] as { name: string; value: number }[]);


const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF'];

export function FinancialOverviewChart() {
  return (
    <ChartContainer config={{}} className="min-h-[200px] w-full aspect-square">
        <PieChart>
            <Tooltip content={<ChartTooltipContent />} />
            <Pie
                data={expenseData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
            >
                {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
            </Pie>
        </PieChart>
    </ChartContainer>
  );
}
