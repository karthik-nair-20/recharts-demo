export function ChartTypeSelector({ chartType, onChartTypeChange }) {
  const chartTypes = [
    { id: 'line', label: 'Line' },
    { id: 'bar', label: 'Bar' },
    { id: 'area', label: 'Area' },
    { id: 'scatter', label: 'Scatter' },
    { id: 'pie', label: 'Pie' }
  ];

  return (
    <div className="control-section chart-type-section">
      <h3>Chart Type</h3>
      <div className="chart-type-buttons">
        {chartTypes.map((type) => (
          <button
            key={type.id}
            className={`chart-button ${chartType === type.id ? 'active' : ''}`}
            onClick={() => onChartTypeChange(type.id)}
          >
            {type.label}
          </button>
        ))}
      </div>
    </div>
  );
}
