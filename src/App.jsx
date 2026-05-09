import { useState } from 'react';
import { SensorSelector } from './components/SensorSelector';
import { MeasurementSelector } from './components/MeasurementSelector';
import { ChartTypeSelector } from './components/ChartTypeSelector';
import { Chart } from './components/Chart';
import { InformationPopup } from './components/InformationPopup';
import { mockData } from './data/mockData';
import './App.css';

function App() {
  const [selectedSensors, setSelectedSensors] = useState(['sensor-1', 'sensor-3']);
  const [measurement, setMeasurement] = useState('temperature');
  const [chartType, setChartType] = useState('line');
  const [showInfo, setShowInfo] = useState(false);

  const handleSensorChange = (sensorId, isChecked) => {
    setSelectedSensors((prev) =>
      isChecked
        ? [...prev, sensorId]
        : prev.filter((id) => id !== sensorId)
    );
  };

  const handleMeasurementChange = (newMeasurement) => {
    setMeasurement(newMeasurement);
  };

  const handleChartTypeChange = (newChartType) => {
    setChartType(newChartType);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Sensor Time-Series Data Visualization</h1>
          <p>Select sensors and customize your view</p>
        </div>
        <button className="info-button" onClick={() => setShowInfo(true)}>
          Info
        </button>
      </header>

      <InformationPopup isOpen={showInfo} onClose={() => setShowInfo(false)} />

      <div className="app-content">
        <div className="control-panel">
          <SensorSelector
            sensors={mockData.sensors}
            selectedSensors={selectedSensors}
            onSensorChange={handleSensorChange}
          />
          <MeasurementSelector
            measurement={measurement}
            onMeasurementChange={handleMeasurementChange}
          />
          <ChartTypeSelector
            chartType={chartType}
            onChartTypeChange={handleChartTypeChange}
          />
        </div>

        <div className="chart-area">
          <Chart
            data={mockData.timeSeries}
            chartType={chartType}
            selectedSensors={selectedSensors}
            measurement={measurement}
            timePoints={mockData.timePoints}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
