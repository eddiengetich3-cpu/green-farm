import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';

// Pie Chart Component
export function EmissionPieChart({ breakdown }) {
  const data = [
    { name: 'Fertilizer Emissions', value: breakdown.fertilizer },
    { name: 'Irrigation Emissions', value: breakdown.irrigation },
    { name: 'Soil/Tillage Emissions', value: breakdown.tillage }
  ].filter(item => item.value > 0); // Filter out zero values

  const COLORS = ['#22c55e', '#3b82f6', '#f59e0b'];
  const total = data.reduce((sum, item) => sum + item.value, 0);

  const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    if (percent < 0.05) return null; // Don't show label if less than 5%
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline="central"
        fontSize={12}
        fontWeight="bold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Emission Breakdown</h3>
      <ResponsiveContainer width="100%" height={250} className="min-h-[250px]">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={CustomLabel}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => `${value.toLocaleString()} kg CO₂e`}
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '8px'
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-4 space-y-2">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              <span className="text-gray-700">{item.name}</span>
            </div>
            <span className="font-medium text-gray-800">
              {item.value.toLocaleString()} kg CO₂e
            </span>
          </div>
        ))}
        <div className="pt-2 border-t border-gray-200 mt-2">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span className="text-gray-800">Total:</span>
            <span className="text-gray-800">{total.toLocaleString()} kg CO₂e</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Bar Chart Component - Current vs Reduced
export function EmissionBarChart({ currentEmissions, potentialSavings }) {
  const reducedEmissions = currentEmissions - potentialSavings;
  
  const data = [
    {
      name: 'Current',
      value: currentEmissions,
      label: 'Current Total'
    },
    {
      name: 'Reduced',
      value: reducedEmissions,
      label: 'Potential Reduced Total'
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Current vs Reduced Emissions</h3>
      <ResponsiveContainer width="100%" height={250} className="min-h-[250px]">
        <BarChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12, fill: '#6b7280' }}
            stroke="#9ca3af"
          />
          <YAxis
            tick={{ fontSize: 12, fill: '#6b7280' }}
            stroke="#9ca3af"
            label={{ value: 'kg CO₂e', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#6b7280' } }}
          />
          <Tooltip
            formatter={(value) => [`${value.toLocaleString()} kg CO₂e`, 'Emissions']}
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '8px'
            }}
          />
          <Bar
            dataKey="value"
            radius={[8, 8, 0, 0]}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={index === 0 ? '#ef4444' : '#22c55e'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-4 flex items-center justify-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-red-500" />
          <span className="text-gray-700">Current: {currentEmissions.toLocaleString()} kg CO₂e</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-500" />
          <span className="text-gray-700">Reduced: {reducedEmissions.toLocaleString()} kg CO₂e</span>
        </div>
      </div>
      {potentialSavings > 0 && (
        <div className="mt-2 text-center">
          <span className="text-sm font-semibold text-green-600">
            Potential Savings: {potentialSavings.toLocaleString()} kg CO₂e
          </span>
        </div>
      )}
    </div>
  );
}

// Line/Area Chart Component - Historical Trends
export function EmissionTrendChart({ historicalData }) {
  if (!historicalData || historicalData.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Emission Trends</h3>
        <div className="text-center py-8 text-gray-500">
          <p className="text-sm">No historical data available yet.</p>
          <p className="text-xs mt-1">Calculate emissions multiple times to see trends.</p>
        </div>
      </div>
    );
  }

  // Prepare data for chart (last 12 entries)
  const chartData = historicalData.slice(-12).map((entry, index) => ({
    date: entry.date || `Entry ${index + 1}`,
    current: entry.results.currentEmissions,
    reduced: entry.results.currentEmissions - entry.results.potentialSavings,
    savings: entry.results.potentialSavings
  }));

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Emission Trends Over Time</h3>
      <ResponsiveContainer width="100%" height={250} className="min-h-[250px]">
        <AreaChart data={chartData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1} />
            </linearGradient>
            <linearGradient id="colorReduced" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 10, fill: '#6b7280' }}
            stroke="#9ca3af"
            angle={-45}
            textAnchor="end"
            height={60}
          />
          <YAxis
            tick={{ fontSize: 12, fill: '#6b7280' }}
            stroke="#9ca3af"
            label={{ value: 'kg CO₂e', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#6b7280' } }}
          />
          <Tooltip
            formatter={(value, name) => {
              const labels = {
                current: 'Current Emissions',
                reduced: 'Reduced Emissions',
                savings: 'Potential Savings'
              };
              return [`${value.toLocaleString()} kg CO₂e`, labels[name] || name];
            }}
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '8px'
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
            formatter={(value) => {
              const labels = {
                current: 'Current Emissions',
                reduced: 'Reduced Emissions'
              };
              return labels[value] || value;
            }}
          />
          <Area
            type="monotone"
            dataKey="current"
            stroke="#ef4444"
            fillOpacity={1}
            fill="url(#colorCurrent)"
            name="current"
          />
          <Area
            type="monotone"
            dataKey="reduced"
            stroke="#22c55e"
            fillOpacity={1}
            fill="url(#colorReduced)"
            name="reduced"
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="mt-4 flex items-center justify-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-red-500" />
          <span className="text-gray-600">Current Emissions</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-500" />
          <span className="text-gray-600">Potential Reduced</span>
        </div>
      </div>
    </div>
  );
}

