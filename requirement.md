# Sensor Time-Series Data Visualization - Prototype Requirements

## 1. Overview
Build a simple prototype that demonstrates multi-sensor selection and visualization of time-series data in different chart formats. This is a **proof-of-concept** with no backend/database — all data is mock and hardcoded.

## 2. Core Problem
Users need to:
- Select multiple sensors from a list
- View their data together on a single chart
- Switch between different chart types
- Understand time-series trends at a glance

## 3. User Stories

### Story 1: Select Sensors
As a user, I want to select multiple sensors from a checklist so I can compare their readings.

**Acceptance Criteria:**
- Show list of available sensors (e.g., Sensor-1, Sensor-2, Sensor-3, ..., Sensor-10)
- Checkboxes to select/deselect sensors
- Selected sensors are highlighted/visually distinct

### Story 2: Choose Measurement Type
As a user, I want to select which measurement to visualize (Temperature, Humidity, Pressure) so I can focus on one metric.

**Acceptance Criteria:**
- Dropdown or radio buttons to choose measurement type
- Chart updates when measurement changes
- Default to Temperature

### Story 3: Switch Chart Types
As a user, I want to toggle between different chart types so I can see the data in the format that makes most sense.

**Acceptance Criteria:**
- Support 5 chart types: Line, Bar, Area, Scatter, Pie
- Chart switches instantly when type is selected
- All sensors remain visible when switching (except Pie chart shows proportions)
- Pie chart shows distribution of last recorded values
- Selected chart type is visually distinguished

### Story 4: View Data Over Time
As a user, I want to see all selected sensor values plotted over time so I can identify trends and patterns.

**Acceptance Criteria:**
- X-axis: Time (in hours, e.g., 0-24)
- Y-axis: Sensor values (temperature in °C, humidity in %, etc.)
- Legend showing all selected sensors with different colors
- Each sensor has a distinct color

## 4. Mock Data Structure

```json
{
  "sensors": [
    {
      "id": "sensor-1",
      "name": "Sensor 1",
      "location": "Room A"
    },
    {
      "id": "sensor-2",
      "name": "Sensor 2",
      "location": "Room B"
    }
    // ... 10 sensors total
  ],
  "timeSeries": {
    "sensor-1": {
      "temperature": [20, 21, 22, 23, 24, 23, 22, ...], // 24 data points (hourly)
      "humidity": [45, 46, 47, 48, 50, 49, 48, ...],
      "pressure": [1013, 1012, 1011, 1010, 1009, 1010, 1011, ...]
    },
    "sensor-2": {
      "temperature": [19, 20, 21, 22, 23, 22, 21, ...],
      "humidity": [50, 51, 52, 53, 55, 54, 53, ...],
      "pressure": [1012, 1011, 1010, 1009, 1008, 1009, 1010, ...]
    }
    // ... data for all sensors
  },
  "timePoints": ["00:00", "01:00", "02:00", ..., "23:00"] // 24 hours
}
```

## 5. UI Layout

```
┌────────────────────────────────────────────────────────┐
│     Sensor Time-Series Visualization Prototype         │
├────────────────────────────────────────────────────────┤
│                                                        │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────┐  │
│  │ Sensors      │  │ Measurement  │  │ Chart Type │  │
│  │              │  │              │  │            │  │
│  │ ☐ Sensor 1   │  │ ◉ Temperat.  │  │ ■ Line ■   │  │
│  │ ☑ Sensor 3   │  │ ○ Humidity   │  │ □ Bar      │  │
│  │ ☐ Sensor 5   │  │ ○ Pressure   │  │ □ Area     │  │
│  │ ☑ Sensor 7   │  │              │  │ □ Scatter  │  │
│  │ ☐ Sensor 9   │  │              │  │ □ Pie      │  │
│  └──────────────┘  └──────────────┘  └────────────┘  │
│                                                        │
│  ┌──────────────────────────────────────────────────┐ │
│  │                                                  │ │
│  │         Chart Display Area (Responsive)         │ │
│  │                                                  │ │
│  │  Legend: Sensor 3  Sensor 7                     │ │
│  │                                                  │ │
│  └──────────────────────────────────────────────────┘ │
│                                                        │
└────────────────────────────────────────────────────────┘
```

**UI Design Features:**
- **Formal, Professional Layout**: Minimalist black and white design
- **Header Controls**: Sensor selector, measurement type, and chart type in header row
- **Sensor Panel**: Compact checkbox list, fits in designated column
- **Measurement Panel**: Simple radio buttons with labels
- **Chart Type Panel**: Toggle buttons in a grid (max 5 options)
- **Main Chart Area**: Occupies remaining vertical space
- **No Scrolling**: All controls and chart fit on one screen
- **Clean Typography**: Sans-serif, high contrast text

## 6. Supported Chart Types
1. **Line Chart** - Default. Shows trends clearly, good for time-series visualization.
2. **Bar Chart** - Shows individual readings, easier to compare values at specific time points.
3. **Area Chart** - Filled time-series chart emphasizing magnitude and trends.
4. **Scatter Chart** - Shows individual data points, useful for identifying outliers and patterns.
5. **Pie Chart** - Shows proportion of last recorded values across selected sensors.

## 7. UI/UX Improvements

### Professional Control Panel Design
- **Formal Layout**: Three-column header design with sensor, measurement, and chart type selectors
- **No Scrolling**: All controls and chart fit on single screen viewport
- **Monochrome Palette**: Black text on white background, black borders, minimal visual clutter
- **Clear Boundaries**: Bordered sections for distinct control areas
- **Compact Design**: Efficient use of space without excessive padding or shadows
- **Toggle Buttons**: Simple on/off states for chart type selection

### Visual Feedback
- **Active Indicator**: Filled/highlighted state for selected chart type (black fill)
- **Focus States**: Clear border or background change on interaction
- **Simple Transitions**: Minimal animations, immediate feedback
- **High Contrast**: Black and white only for accessibility and professionalism
- **Clear Labels**: All controls clearly labeled without icons or visual decoration

## 8. Tech Stack (Minimal & Simple)

| Layer | Choice | Why |
|-------|--------|-----|
| **Framework** | React | Lightweight, component-based UI |
| **Charting** | Recharts | Simple, React-friendly, minimal setup |
| **Styling** | CSS Modules or Tailwind | Just enough for demo UI |
| **State** | React Hooks (useState) | No Redux/Context overhead needed |
| **Build** | Vite (or Create React App) | Fast setup, no over-configuration |

**NO:**
- ❌ Node.js backend
- ❌ Database
- ❌ API calls
- ❌ Redux/MobX
- ❌ TypeScript (use JS for simplicity)
- ❌ Authentication/Authorization

## 9. Success Criteria

- [ ] User can select/deselect multiple sensors via checkboxes
- [ ] Chart displays only selected sensors
- [ ] User can choose measurement type (Temperature, Humidity, Pressure)
- [ ] Chart updates when measurement type changes
- [ ] User can switch between 5 chart types instantly
- [ ] Line Chart: Shows time-series with trends
- [ ] Bar Chart: Shows discrete values at each time point
- [ ] Area Chart: Filled time-series with magnitude emphasis
- [ ] Scatter Chart: Shows individual data points as dots
- [ ] Pie Chart: Shows proportion of values from last data point
- [ ] All sensors visible in legend with distinct colors
- [ ] Time axis shows hourly labels (0:00 - 23:00)
- [ ] Control panel and chart fit on full screen without scrolling
- [ ] Chart type buttons have clear active/inactive states
- [ ] Color scheme is professional (white and black only)
- [ ] No emojis in UI
- [ ] No console errors
- [ ] Works on desktop browser (Chrome/Firefox)

## 10. Out of Scope

- Mobile/responsive design (desktop only for prototype)
- Real-time data updates
- Data download/export
- Historical data beyond 24 hours
- Custom color selection
- Zoom/pan on chart
- Backend API or database
- Persistence (data resets on page reload)

## 11. File Structure (Suggested)

```
src/
├── components/
│   ├── SensorSelector.jsx      // Checkbox list for sensors
│   ├── MeasurementSelector.jsx // Radio buttons for measurement type
│   ├── ChartTypeSelector.jsx   // Chart type buttons
│   └── Chart.jsx               // Recharts component
├── data/
│   └── mockData.js             // Hardcoded sensor data
├── App.jsx
└── App.css
```

---

## Notes
- Keep it simple. The goal is to **prove the concept works**, not build a production app.
- Use realistic mock data (temperature 15-30°C, humidity 30-80%, pressure 1008-1015 hPa).
- Each sensor's data should vary slightly to make comparisons interesting.
- Test with 3-5 sensors selected at once to ensure chart readability.
