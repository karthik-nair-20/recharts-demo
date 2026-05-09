export function SensorSelector({ sensors, selectedSensors, onSensorChange }) {
  return (
    <div className="control-section">
      <h3>Sensors</h3>
      <div className="sensor-list">
        {sensors.map((sensor) => (
          <label key={sensor.id} className="sensor-checkbox">
            <input
              type="checkbox"
              checked={selectedSensors.includes(sensor.id)}
              onChange={(e) => onSensorChange(sensor.id, e.target.checked)}
            />
            <span>{sensor.name}</span>
            <small>({sensor.location})</small>
          </label>
        ))}
      </div>
    </div>
  );
}
