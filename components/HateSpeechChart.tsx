'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { platform: 'TikTok', hateRate: 34, color: '#6B46C1' },
  { platform: 'Instagram Reels', hateRate: 28, color: '#7C3AED' },
  { platform: 'YouTube Shorts', hateRate: 22, color: '#8B5CF6' },
  { platform: 'Snapchat', hateRate: 18, color: '#A78BFA' },
];

export default function HateSpeechChart() {
  return (
    <div className="h-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis 
            dataKey="platform" 
            stroke="#888"
            tick={{ fill: '#888', fontSize: 12 }}
            angle={-15}
            textAnchor="end"
            height={60}
          />
          <YAxis 
            stroke="#888"
            tick={{ fill: '#888', fontSize: 12 }}
            label={{ value: 'Hate Speech %', angle: -90, position: 'insideLeft', fill: '#888' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1a1a1a', 
              border: '1px solid #333',
              borderRadius: '8px',
              color: '#fff'
            }}
          />
          <Bar dataKey="hateRate" radius={[8, 8, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
