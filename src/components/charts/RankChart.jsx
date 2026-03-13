import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { CHART_COLORS } from '@/utils/constants'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-neutral-200">
        <p className="font-medium text-neutral-900">{label}</p>
        <p className="text-sm text-neutral-600">Score: {payload[0].value}</p>
      </div>
    )
  }
  return null
}

export function RankChart({ data, currentUserRank, height = 300 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={data.slice(0, 10)}
        layout="vertical"
        margin={{ top: 5, right: 30, left: 60, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" horizontal={false} />
        <XAxis
          type="number"
          tick={{ fill: '#737373', fontSize: 12 }}
          tickLine={{ stroke: '#e5e5e5' }}
          axisLine={{ stroke: '#e5e5e5' }}
          domain={[0, 100]}
        />
        <YAxis
          type="category"
          dataKey="name"
          tick={{ fill: '#737373', fontSize: 12 }}
          tickLine={false}
          axisLine={{ stroke: '#e5e5e5' }}
          width={80}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f5f5f5' }} />
        <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={20}>
          {data.slice(0, 10).map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={entry.rank === currentUserRank ? CHART_COLORS.primary : '#e5e5e5'}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

export default RankChart
