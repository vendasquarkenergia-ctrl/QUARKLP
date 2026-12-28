import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { project } from '../lib/savings';

const short = (value: number) => (value >= 1_000 ? `R$ ${(value / 1_000).toFixed(1).replace('.0', '').replace('.', ',')} mil` : `R$ ${value}`);
const full = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

export default function SavingsChart({ data }: { data: ReturnType<typeof project>['chart'] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 40, right: 10, left: 10, bottom: 0 }}>
        <defs>
          <linearGradient id="colorGrid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#FF6961" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#FF6961" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorSolar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#D1E151" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#D1E151" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="year" stroke="#86868B" fontSize={12} tickLine={false} axisLine={false} dy={10} minTickGap={24} />
        <YAxis stroke="#86868B" fontSize={12} tickLine={false} axisLine={false} tickFormatter={short} width={72} />
        <Tooltip
          contentStyle={{ backgroundColor: '#0B0B0C', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
          itemStyle={{ color: '#fff' }}
          formatter={(value: number) => `${full(value)}/mês`}
          labelStyle={{ color: '#A1A1A6', marginBottom: '4px' }}
        />
        <Area type="monotone" dataKey="grid" name="Sem solar" stroke="#FF6961" strokeWidth={3} fillOpacity={1} fill="url(#colorGrid)" />
        <Area type="monotone" dataKey="solar" name="Com solar" stroke="#D1E151" strokeWidth={3} fillOpacity={1} fill="url(#colorSolar)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
