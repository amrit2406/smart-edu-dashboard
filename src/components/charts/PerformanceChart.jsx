import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { CHART_COLORS } from '@/utils/constants'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-neutral-200">
        <p className="font-medium text-neutral-900 mb-2">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value}%
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function PerformanceChart({ data, height = 300 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
        <XAxis
          dataKey="month"
          tick={{ fill: '#737373', fontSize: 12 }}
          tickLine={{ stroke: '#e5e5e5' }}
          axisLine={{ stroke: '#e5e5e5' }}
        />
        <YAxis
          tick={{ fill: '#737373', fontSize: 12 }}
          tickLine={{ stroke: '#e5e5e5' }}
          axisLine={{ stroke: '#e5e5e5' }}
          domain={[0, 100]}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ paddingTop: 20 }}
          iconType="circle"
          iconSize={8}
        />
        <Line
          type="monotone"
          dataKey="score"
          stroke={CHART_COLORS.primary}
          strokeWidth={2}
          dot={{ fill: CHART_COLORS.primary, strokeWidth: 2 }}
          activeDot={{ r: 6 }}
          name="Score"
        />
        <Line
          type="monotone"
          dataKey="attendance"
          stroke={CHART_COLORS.success}
          strokeWidth={2}
          dot={{ fill: CHART_COLORS.success, strokeWidth: 2 }}
          activeDot={{ r: 6 }}
          name="Attendance"
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

export default PerformanceChart
