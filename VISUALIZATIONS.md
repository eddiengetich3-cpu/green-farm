# Emission Impact Calculator - Data Visualizations

## Overview

The Emission Impact Calculator now includes comprehensive data visualizations using Recharts, a lightweight and mobile-friendly charting library for React.

## Charts Implemented

### 1. Pie Chart - Emission Breakdown
**Location**: Top of results page

**Features**:
- Shows breakdown of emissions by category:
  - Fertilizer Emissions (Green)
  - Irrigation Emissions (Blue)
  - Soil/Tillage Emissions (Orange)
- Percentage labels on slices (only shown if >5%)
- Color-coded legend below chart
- Total emissions displayed
- Filters out zero-value categories

**Data Source**: `results.breakdown` object

### 2. Bar Chart - Current vs Reduced Emissions
**Location**: Top of results page (next to pie chart)

**Features**:
- Compares two bars:
  - Current Total (Red)
  - Potential Reduced Total (Green)
- Shows exact values in tooltips
- Y-axis labeled with "kg CO₂e"
- Color-coded legend
- Displays potential savings below chart

**Data Source**: 
- `results.currentEmissions`
- `results.potentialSavings`

### 3. Area Chart - Historical Trends
**Location**: Below recommendations section

**Features**:
- Shows emission trends over time
- Displays up to 12 historical entries
- Two area lines:
  - Current Emissions (Red gradient)
  - Potential Reduced Emissions (Green gradient)
- X-axis shows dates/entry numbers
- Y-axis labeled with "kg CO₂e"
- Empty state message when no historical data
- Clear button to delete historical data

**Data Source**: Historical data stored in localStorage

## Historical Data Tracking

### Storage
- Uses `localStorage` (works offline)
- Key: `emissionHistoricalData`
- Stores last 12 entries automatically
- Each entry includes:
  - Timestamp
  - Date (formatted)
  - Input values
  - Calculation results

### Features
- **Auto-save**: Every calculation is automatically saved
- **Auto-load**: Historical data loads on component mount
- **Clear function**: Users can clear all historical data
- **Limit**: Keeps only last 12 entries (prevents storage bloat)

## Mobile Optimization

### Responsive Design
- Charts use `ResponsiveContainer` for automatic sizing
- Grid layout: 1 column on mobile, 2 columns on desktop
- Touch-friendly tooltips
- Readable font sizes (10-12px)
- Minimum height constraints for visibility

### Performance
- Client-side rendering (no API calls)
- Lightweight library (Recharts ~200KB)
- Efficient data processing
- Lazy loading of chart components

## Usage

### Viewing Charts
1. Calculate emissions (fills current data)
2. Charts automatically display:
   - Pie chart shows breakdown
   - Bar chart shows comparison
   - Area chart shows trends (if historical data exists)

### Historical Trends
1. Calculate emissions multiple times
2. Each calculation is saved automatically
3. Area chart updates with new data points
4. View up to 12 historical entries

### Clearing Historical Data
1. Click trash icon on trend chart
2. Confirm deletion
3. Chart shows empty state

## Technical Details

### Library
- **Recharts** v2.10.3
- React-native compatible
- SVG-based (scalable)
- No external dependencies

### Components
- `EmissionPieChart` - Pie chart component
- `EmissionBarChart` - Bar chart component
- `EmissionTrendChart` - Area/line chart component

### Data Flow
```
User Inputs → Calculate → Save to History → Display Charts
                                      ↓
                              Load Historical Data
                                      ↓
                              Display Trend Chart
```

## Chart Colors

- **Fertilizer**: Green (#22c55e)
- **Irrigation**: Blue (#3b82f6)
- **Tillage**: Orange (#f59e0b)
- **Current Emissions**: Red (#ef4444)
- **Reduced Emissions**: Green (#22c55e)

## Accessibility

- ARIA labels on interactive elements
- High contrast colors
- Clear labels and legends
- Tooltip information on hover/touch
- Keyboard navigation support

## Future Enhancements

- Export charts as images
- Share charts via link
- Custom date range selection
- Comparison with regional averages
- Animated transitions
- Dark mode support

