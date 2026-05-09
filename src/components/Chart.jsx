import {
  LineChart,
  BarChart,
  AreaChart,
  ScatterChart,
  PieChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Line,
  Bar,
  Area,
  Scatter,
  Pie
} from 'recharts';

const COLORS = [
  '#3498db',
  '#e74c3c',
  '#27ae60',
  '#f39c12',
  '#9b59b6',
  '#1abc9c',
  '#34495e',
  '#e67e22',
  '#16a085',
  '#2980b9'
];

export function Chart({ data, chartType, selectedSensors, measurement, timePoints }) {
  if (selectedSensors.length === 0) {
    return (
      <div className="chart-container empty">
        <p>Select at least one sensor to display data</p>
      </div>
    );
  }

  // Transform data into format Recharts expects
  const chartData = timePoints.map((time, index) => {
    const dataPoint = { time };
    selectedSensors.forEach((sensorId, colorIndex) => {
      dataPoint[sensorId] = data[sensorId][measurement][index];
    });
    return dataPoint;
  });

  const yAxisLabel = {
    temperature: 'Temperature (°C)',
    humidity: 'Humidity (%)',
    pressure: 'Pressure (hPa)'
  }[measurement];

  const commonProps = {
    data: chartData,
    margin: { top: 5, right: 30, left: 0, bottom: 5 }
  };

  const renderChart = () => {
    const lines = selectedSensors.map((sensorId, index) => (
      <Line
        key={sensorId}
        type="monotone"
        dataKey={sensorId}
        stroke={COLORS[index % COLORS.length]}
        dot={false}
        name={sensorId}
      />
    ));

    const bars = selectedSensors.map((sensorId, index) => (
      <Bar
        key={sensorId}
        dataKey={sensorId}
        fill={COLORS[index % COLORS.length]}
        name={sensorId}
      />
    ));

    const areas = selectedSensors.map((sensorId, index) => (
      <Area
        key={sensorId}
        type="monotone"
        dataKey={sensorId}
        fill={COLORS[index % COLORS.length]}
        stroke={COLORS[index % COLORS.length]}
        fillOpacity={0.6}
        name={sensorId}
      />
    ));

    const scatters = selectedSensors.map((sensorId, index) => (
      <Scatter
        key={sensorId}
        name={sensorId}
        dataKey={sensorId}
        fill={COLORS[index % COLORS.length]}
      />
    ));

    // For Pie chart - show last values
    const pieData = selectedSensors.map((sensorId, index) => ({
      name: sensorId,
      value: data[sensorId][measurement][data[sensorId][measurement].length - 1],
      fill: COLORS[index % COLORS.length]
    }));

    switch (chartType) {
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis label={{ value: yAxisLabel, angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            {bars}
          </BarChart>
        );
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis label={{ value: yAxisLabel, angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            {areas}
          </AreaChart>
        );
      case 'scatter':
        return (
          <ScatterChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="category" dataKey="time" />
            <YAxis label={{ value: yAxisLabel, angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            {scatters}
          </ScatterChart>
        );
      case 'pie':
        return (
          <PieChart width={500} height={400}>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            />
            <Tooltip />
          </PieChart>
        );
      case 'line':
      default:
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis label={{ value: yAxisLabel, angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            {lines}
          </LineChart>
        );
    }
  };

  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height={500}>
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
}
