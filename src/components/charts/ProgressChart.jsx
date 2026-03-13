import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  PolarAngleAxis,
} from 'recharts'
import { CHART_COLORS } from '@/utils/constants'

export function ProgressChart({
  value,
  maxValue = 100,
  size = 120,
  label,
  color = CHART_COLORS.primary,
}) {
  const data = [{ value, fill: color }]
  const percentage = Math.round((value / maxValue) * 100)

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="70%"
          outerRadius="100%"
          barSize={8}
          data={data}
          startAngle={90}
          endAngle={-270}
        >
          <PolarAngleAxis
            type="number"
            domain={[0, maxValue]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            background={{ fill: '#f5f5f5' }}
            dataKey="value"
            cornerRadius={4}
            angleAxisId={0}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-neutral-900">{percentage}%</span>
        {label && <span className="text-xs text-neutral-500">{label}</span>}
      </div>
    </div>
  )
}

export function MultiProgressChart({ items, height = 200 }) {
  const data = items.map((item, index) => ({
    ...item,
    fill: item.color || [
      CHART_COLORS.primary,
      CHART_COLORS.success,
      CHART_COLORS.info,
      CHART_COLORS.warning,
    ][index % 4],
  }))

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadialBarChart
        cx="50%"
        cy="50%"
        innerRadius="20%"
        outerRadius="90%"
        barSize={12}
        data={data}
        startAngle={180}
        endAngle={0}
      >
        <RadialBar
          background={{ fill: '#f5f5f5' }}
          dataKey="value"
          cornerRadius={6}
          label={{ position: 'insideStart', fill: '#fff', fontSize: 11 }}
        />
      </RadialBarChart>
    </ResponsiveContainer>
  )
}

export default ProgressChart
