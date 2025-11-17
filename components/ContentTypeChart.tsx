'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const data = [
  { name: 'Offensive Language', value: 42, color: '#6B46C1' },
  { name: 'Harassment', value: 28, color: '#7C3AED' },
  { name: 'Hate Speech', value: 18, color: '#8B5CF6' },
  { name: 'Other', value: 12, color: '#A78BFA' },
];

export default function ContentTypeChart() {
  return (
    <div className="h-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1a1a1a', 
              border: '1px solid #333',
              borderRadius: '8px',
              color: '#fff'
            }}
          />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            iconType="circle"
            wrapperStyle={{ fontSize: '12px', color: '#888' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
