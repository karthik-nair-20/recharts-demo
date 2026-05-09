export function InformationPopup({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>

        <h2>Sensor Time-Series Data Visualization</h2>

        <h3>Project Overview</h3>
        <p>
          This is a proof-of-concept prototype that demonstrates multi-sensor data visualization
          with time-series analysis capabilities. Users can select multiple sensors and visualize
          their measurement data across different chart formats to identify trends and patterns.
        </p>

        <h3>How It Works</h3>
        <ul>
          <li><strong>Sensor Selection:</strong> Use the checkboxes to select one or more sensors from the available list. The system supports up to 10 sensors.</li>
          <li><strong>Measurement Type:</strong> Choose which measurement to display (Temperature, Humidity, or Pressure). All selected sensors will be visualized for the chosen measurement.</li>
          <li><strong>Chart Type:</strong> Switch between 5 different chart types to view data in different formats:
            <ul style={{ marginTop: '0.5rem' }}>
              <li><strong>Line Chart:</strong> Shows trends clearly, ideal for time-series analysis</li>
              <li><strong>Bar Chart:</strong> Displays individual values, easier comparison at specific times</li>
              <li><strong>Area Chart:</strong> Emphasizes magnitude with filled regions under the curve</li>
              <li><strong>Scatter Chart:</strong> Highlights individual data points, useful for outlier detection</li>
              <li><strong>Pie Chart:</strong> Shows proportional distribution of the last recorded values</li>
            </ul>
          </li>
        </ul>

        <h3>Measurement Units</h3>
        <div className="measurement-units">
          <h4>Temperature</h4>
          <p><strong>Unit:</strong> °C (Celsius)</p>
          <p><strong>Range:</strong> 15-30°C</p>
          <p><strong>Description:</strong> Ambient temperature readings from each sensor in degrees Celsius.</p>
        </div>

        <div className="measurement-units">
          <h4>Humidity</h4>
          <p><strong>Unit:</strong> % (Percentage)</p>
          <p><strong>Range:</strong> 30-85%</p>
          <p><strong>Description:</strong> Relative humidity levels indicating moisture content in the air.</p>
        </div>

        <div className="measurement-units">
          <h4>Pressure</h4>
          <p><strong>Unit:</strong> hPa (Hectopascals)</p>
          <p><strong>Range:</strong> 1008-1015 hPa</p>
          <p><strong>Description:</strong> Atmospheric pressure readings, useful for weather pattern analysis.</p>
        </div>

        <h3>Data Information</h3>
        <ul>
          <li><strong>Time Coverage:</strong> 24 hours of hourly data (00:00 to 23:00)</li>
          <li><strong>Sensor Count:</strong> 10 sensors monitoring different locations</li>
          <li><strong>Data Type:</strong> Mock data - all values are simulated for demonstration</li>
          <li><strong>Update Frequency:</strong> Data is static (no real-time updates in this prototype)</li>
        </ul>

        <h3>Features</h3>
        <ul>
          <li>Select multiple sensors for comparative analysis</li>
          <li>Switch between measurement types instantly</li>
          <li>Display data in 5 different chart formats</li>
          <li>Interactive legends showing selected sensors</li>
          <li>Hover tooltips for detailed values</li>
          <li>Responsive design for various screen sizes</li>
        </ul>

        <h3>Technical Details</h3>
        <p>
          <strong>Technology Stack:</strong> React with Recharts for visualization. All data is client-side
          (no backend or database). This prototype is designed for educational and demonstration purposes.
        </p>
      </div>
    </div>
  );
}
