# Excel Data Integration Guide

## Current Implementation Status

✅ **Completed Features:**
- React application with TypeScript
- Home page with blog posts collection
- Portfolio page with trading returns table
- Equity curve and drawdown charts
- Month-on-month returns display
- Excel file uploader component
- Professional UI matching CapitalMind design
- Responsive layout and navigation

## How to Integrate Your Excel Data

### Step 1: Upload Your Excel File
1. Navigate to the Portfolio page (http://localhost:3001/portfolio)
2. You'll see an "Upload Excel Data" section at the top
3. Drag and drop your "Front end Assignment Historical NAV Report.xlsx" file or click to browse
4. The system will preview the first 10 rows of your data

### Step 2: Data Mapping (Manual Implementation Needed)

The uploaded Excel data needs to be mapped to the application's data structure. Here's what you need to do:

#### A. Portfolio Returns Mapping
Your Excel file likely contains columns for:
- Portfolio name (e.g., "Focused", "NIFTY50")
- Various time period returns (YTD, 1D, 1W, 1M, 3M, 6M, 1Y, 3Y, 5Y, 10Y)
- Maximum drawdown

Map this to the `PortfolioReturn` interface in `src/data/portfolioData.ts`:

```typescript
export interface PortfolioReturn {
  name: string;
  ytd: number;
  '1d': number;
  '1w': number;
  '1m': number;
  '3m': number;
  '6m': number;
  '1y': number;
  '3y': number;
  '5y': number;
  '10y': number;
  maxdd: number;
}
```

#### B. Equity Curve Data Mapping
Your Excel should contain historical NAV data with:
- Date column
- Portfolio value columns
- Benchmark values

Map this to the `EquityCurveData` interface:

```typescript
export interface EquityCurveData {
  date: string;
  focused: number;
  nifty50: number;
  drawdown: number;
}
```

#### C. Monthly Returns Mapping
If your Excel contains month-by-month performance:

```typescript
export interface MonthlyReturn {
  year: number;
  month: string;
  focusedReturn: number;
  nifty50Return: number;
  outperformance: number;
}
```

### Step 3: Update the ExcelDataUploader Component

Modify `src/components/ExcelDataUploader.tsx` to include data transformation logic:

```typescript
const transformExcelData = (rawData: any[]) => {
  // Your transformation logic here
  const headers = rawData[0]; // First row contains headers
  const dataRows = rawData.slice(1); // Rest are data rows
  
  // Transform to portfolioReturns format
  const portfolioData = dataRows.map(row => ({
    name: row[0], // Assuming first column is portfolio name
    ytd: parseFloat(row[1]) || 0,
    '1d': parseFloat(row[2]) || 0,
    // ... map other columns
  }));
  
  return portfolioData;
};
```

### Step 4: Update Charts with Real Data

Once data is transformed, update the Portfolio component to use real data instead of mock data:

```typescript
// In Portfolio.tsx
const [realPortfolioData, setRealPortfolioData] = useState(portfolioReturns);
const [realEquityData, setRealEquityData] = useState(equityCurveData);

const handleDataProcessed = (data: any[]) => {
  const transformedData = transformExcelData(data);
  setRealPortfolioData(transformedData.portfolioReturns);
  setRealEquityData(transformedData.equityCurveData);
};
```

## Current Data Structure Examples

### Mock Portfolio Returns
```typescript
{
  name: 'Focused',
  ytd: -1.7,
  '1d': 0.1,
  '1w': 2.9,
  '1m': 7.6,
  '3m': 2.2,
  '6m': 10.1,
  '1y': 43.5,
  '3y': 23.9,
  '5y': 22.5,
  '10y': -2.8,
  maxdd: -40.3
}
```

### Mock Equity Curve Data
```typescript
{
  date: '2024-06-01',
  focused: 260,
  nifty50: 198,
  drawdown: 0
}
```

## Features Ready for Real Data

1. **Trading Returns Table**: Displays portfolio performance vs benchmark
2. **Equity Curve Chart**: Line chart showing performance over time
3. **Drawdown Chart**: Area chart showing portfolio drawdowns
4. **Monthly Returns Table**: Month-by-month performance breakdown
5. **Color-coded Performance**: Negative returns shown in red
6. **Responsive Charts**: Auto-resize based on screen size
7. **Interactive Tooltips**: Hover over charts for detailed information

## Next Steps

1. **Examine Your Excel File Structure**: Open your Excel file and note the column headers and data layout
2. **Update Data Transformation**: Modify the `handleDataProcessed` function to match your Excel structure
3. **Test with Real Data**: Upload your file and verify the transformations work correctly
4. **Fine-tune Charts**: Adjust chart formatting, colors, and labels as needed
5. **Add Error Handling**: Implement validation for uploaded data format

## Technical Notes

- The application uses Recharts for data visualization
- All styling is done with Styled Components
- TypeScript interfaces ensure type safety
- React Router handles navigation between pages
- Excel parsing is handled by the `xlsx` library

## Support

If you need help with:
- Excel data structure analysis
- Data transformation logic
- Chart customization
- UI/UX improvements

Feel free to ask for assistance with any specific aspects of the implementation!
