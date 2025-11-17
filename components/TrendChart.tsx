'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', reports: 1200 },
  { month: 'Feb', reports: 1900 },
  { month: 'Mar', reports: 2400 },
  { month: 'Apr', reports: 3200 },
  { month: 'May', reports: 4100 },
  { month: 'Jun', reports: 5300 },
];

export default function TrendChart() {
  return (
    <div className="h-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis 
            dataKey="month" 
            stroke="#888"
            tick={{ fill: '#888', fontSize: 12 }}
          />
          <YAxis 
            stroke="#888"
            tick={{ fill: '#888', fontSize: 12 }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1a1a1a', 
              border: '1px solid #333',
              borderRadius: '8px',
              color: '#fff'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="reports" 
            stroke="#6B46C1" 
            strokeWidth={3}
            dot={{ fill: '#6B46C1', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
