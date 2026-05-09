export function MeasurementSelector({ measurement, onMeasurementChange }) {
  const measurements = [
    { id: 'temperature', label: 'Temperature (°C)' },
    { id: 'humidity', label: 'Humidity (%)' },
    { id: 'pressure', label: 'Pressure (hPa)' }
  ];

  return (
    <div className="control-section measurement-section">
      <h3>Measurement</h3>
      <div className="measurement-options">
        {measurements.map((m) => (
          <label key={m.id} className="measurement-radio">
            <input
              type="radio"
              name="measurement"
              value={m.id}
              checked={measurement === m.id}
              onChange={(e) => onMeasurementChange(e.target.value)}
            />
            <span>{m.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
