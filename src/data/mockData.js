// Generate time points (00:00 to 23:00)
const generateTimePoints = () => {
  return Array.from({ length: 24 }, (_, i) =>
    `${String(i).padStart(2, '0')}:00`
  );
};

// Generate realistic sensor data
const generateSensorData = (baseTemp, tempVariation = 5) => {
  return {
    temperature: Array.from({ length: 24 }, (_, i) =>
      Math.round((baseTemp + Math.sin(i / 4) * tempVariation + Math.random() * 2) * 10) / 10
    ),
    humidity: Array.from({ length: 24 }, (_, i) =>
      Math.max(30, Math.min(85, Math.round(50 + Math.cos(i / 6) * 15 + Math.random() * 5)))
    ),
    pressure: Array.from({ length: 24 }, (_, i) =>
      Math.round((1011 + Math.sin(i / 8) * 2 + Math.random() * 1) * 10) / 10
    )
  };
};

export const mockData = {
  sensors: [
    { id: 'sensor-1', name: 'Sensor 1', location: 'Room A' },
    { id: 'sensor-2', name: 'Sensor 2', location: 'Room B' },
    { id: 'sensor-3', name: 'Sensor 3', location: 'Room C' },
    { id: 'sensor-4', name: 'Sensor 4', location: 'Room D' },
    { id: 'sensor-5', name: 'Sensor 5', location: 'Room E' },
    { id: 'sensor-6', name: 'Sensor 6', location: 'Room F' },
    { id: 'sensor-7', name: 'Sensor 7', location: 'Room G' },
    { id: 'sensor-8', name: 'Sensor 8', location: 'Room H' },
    { id: 'sensor-9', name: 'Sensor 9', location: 'Room I' },
    { id: 'sensor-10', name: 'Sensor 10', location: 'Room J' }
  ],
  timeSeries: {
    'sensor-1': generateSensorData(22, 4),
    'sensor-2': generateSensorData(20, 3),
    'sensor-3': generateSensorData(24, 5),
    'sensor-4': generateSensorData(21, 3),
    'sensor-5': generateSensorData(23, 4),
    'sensor-6': generateSensorData(19, 3),
    'sensor-7': generateSensorData(25, 4),
    'sensor-8': generateSensorData(22, 3),
    'sensor-9': generateSensorData(20, 5),
    'sensor-10': generateSensorData(23, 3)
  },
  timePoints: generateTimePoints()
};
