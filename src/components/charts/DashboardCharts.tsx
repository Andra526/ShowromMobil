import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import type { MonthlyStat } from '@/types';

const tooltipStyle = {
  backgroundColor: '#161A1F',
  border: '1px solid #2A313A',
  borderRadius: '8px',
  fontSize: '12px',
  color: '#F5F3EF',
};

export function CarsSoldChart({ data }: { data: MonthlyStat[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1F242B" vertical={false} />
        <XAxis dataKey="month" tick={{ fill: '#8B96A5', fontSize: 11 }} axisLine={{ stroke: '#2A313A' }} tickLine={false} />
        <YAxis tick={{ fill: '#8B96A5', fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,138,61,0.06)' }} />
        <Bar dataKey="total" fill="#FF8A3D" radius={[4, 4, 0, 0]} maxBarSize={32} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function BookingsChart({ data }: { data: MonthlyStat[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1F242B" vertical={false} />
        <XAxis dataKey="month" tick={{ fill: '#8B96A5', fontSize: 11 }} axisLine={{ stroke: '#2A313A' }} tickLine={false} />
        <YAxis tick={{ fill: '#8B96A5', fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: '#FF8A3D', strokeWidth: 1 }} />
        <Line type="monotone" dataKey="total" stroke="#34C77B" strokeWidth={2.5} dot={{ fill: '#34C77B', r: 3 }} activeDot={{ r: 5 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
