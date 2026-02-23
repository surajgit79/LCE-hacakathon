import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { motion } from 'framer-motion'

const COLORS = ['#7C5CFC', '#00D4AA', '#FFB347', '#FF5C5C', '#4CAF82', '#8B8BA7']

const ChartTab = ({ chart }) => {
  if (!chart) return <div className="text-text-secondary">No chart data available</div>

  const { chart_type, title, description, data, x_label, y_label } = chart

  const renderChart = () => {
    switch (chart_type) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2E2E45" />
              <XAxis dataKey="name" stroke="#8B8BA7" />
              <YAxis stroke="#8B8BA7" label={{ value: y_label, angle: -90, position: 'insideLeft', fill: '#8B8BA7' }} />
              <Tooltip contentStyle={{ backgroundColor: '#1E1E2E', border: '1px solid #2E2E45', borderRadius: '8px' }} />
              <Bar dataKey="value" fill="#7C5CFC" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2E2E45" />
              <XAxis dataKey="name" stroke="#8B8BA7" />
              <YAxis stroke="#8B8BA7" label={{ value: y_label, angle: -90, position: 'insideLeft', fill: '#8B8BA7' }} />
              <Tooltip contentStyle={{ backgroundColor: '#1E1E2E', border: '1px solid #2E2E45', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="value" stroke="#7C5CFC" strokeWidth={2} dot={{ fill: '#7C5CFC' }} />
            </LineChart>
          </ResponsiveContainer>
        )
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                fill="#7C5CFC"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1E1E2E', border: '1px solid #2E2E45', borderRadius: '8px' }} />
            </PieChart>
          </ResponsiveContainer>
        )
      default:
        return null
    }
  }

  return (
    <div className="max-w-4xl">
      <div className="bg-bg-card border border-border rounded-2xl p-6 mb-6">
        <h3 className="text-lg font-semibold text-text-primary mb-2">{title}</h3>
        <p className="text-text-secondary text-sm">{description}</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-bg-card border border-border rounded-2xl p-6"
      >
        {renderChart()}
      </motion.div>
    </div>
  )
}

export default ChartTab
