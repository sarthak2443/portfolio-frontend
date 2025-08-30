import React, { useState } from 'react';
import styled from 'styled-components';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { portfolioReturns, equityCurveData, monthlyReturns } from '../data/portfolioData';
import ExcelDataUploader from '../components/ExcelDataUploader';

const PortfolioContainer = styled.div`
  padding: 40px;
  max-width: 1200px;
`;

const PageTitle = styled.h1`
  font-size: 36px;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 40px;
`;

const Section = styled.section`
  margin-bottom: 40px;
`;

const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 24px;
`;

const ReturnsTable = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  overflow: hidden;
  margin-bottom: 40px;
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 100px repeat(11, 80px);
  background-color: #f9fafb;
  border-bottom: 1px solid #e5e7eb;
  font-weight: 600;
  color: #374151;
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 100px repeat(11, 80px);
  border-bottom: 1px solid #f3f4f6;

  &:last-child {
    border-bottom: none;
  }
`;

const TableCell = styled.div<{ $isHeader?: boolean; $isNegative?: boolean }>`
  padding: 12px 8px;
  text-align: ${props => props.$isHeader ? 'center' : 'right'};
  font-weight: ${props => props.$isHeader ? '600' : '400'};
  color: ${props => {
    if (props.$isHeader) return '#374151';
    if (props.$isNegative) return '#dc2626';
    return '#1f2937';
  }};
  font-size: 14px;
  border-right: 1px solid #f3f4f6;

  &:first-child {
    text-align: left;
    font-weight: 600;
  }
`;

const ChartContainer = styled.div`
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  margin-bottom: 24px;
`;

const ChartTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 16px;
`;

const DateRange = styled.div`
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 20px;
`;

const Portfolio: React.FC = () => {
  const [uploadedData, setUploadedData] = useState<any[]>([]);

  const handleDataProcessed = (data: any[]) => {
    setUploadedData(data);
    console.log('Processing uploaded Excel data:', data);
    // Here you would transform the Excel data into your portfolio format
    // and update the charts and tables accordingly
  };

  const formatPercentage = (value: number) => {
    const formatted = value.toFixed(1);
    return value >= 0 ? `${formatted}%` : `${formatted}%`;
  };

  return (
    <PortfolioContainer>
      <PageTitle>Trading Returns</PageTitle>

      <ExcelDataUploader onDataProcessed={handleDataProcessed} />

      {uploadedData.length > 0 && (
        <div style={{ marginBottom: '24px', padding: '16px', backgroundColor: '#dcfdf7', borderRadius: '8px', border: '1px solid #a7f3d0' }}>
          <p style={{ margin: 0, color: '#065f46' }}>
            ✅ Excel data uploaded successfully! ({uploadedData.length} rows)
            <br />
            <small>Note: Integration with charts is ready for implementation. The data structure will need to be mapped to match the portfolio interfaces.</small>
          </p>
        </div>
      )}

      <Section>
        <SectionTitle>Portfolio Performance</SectionTitle>
        <ReturnsTable>
          <TableHeader>
            <TableCell $isHeader>NAME</TableCell>
            <TableCell $isHeader>YTD</TableCell>
            <TableCell $isHeader>1D</TableCell>
            <TableCell $isHeader>1W</TableCell>
            <TableCell $isHeader>1M</TableCell>
            <TableCell $isHeader>3M</TableCell>
            <TableCell $isHeader>6M</TableCell>
            <TableCell $isHeader>1Y</TableCell>
            <TableCell $isHeader>3Y</TableCell>
            <TableCell $isHeader>5Y</TableCell>
            <TableCell $isHeader>10Y</TableCell>
            <TableCell $isHeader>MAXDD</TableCell>
          </TableHeader>
          {portfolioReturns.map((portfolio) => (
            <TableRow key={portfolio.name}>
              <TableCell>{portfolio.name}</TableCell>
              <TableCell $isNegative={portfolio.ytd < 0}>{formatPercentage(portfolio.ytd)}</TableCell>
              <TableCell $isNegative={portfolio['1d'] < 0}>{formatPercentage(portfolio['1d'])}</TableCell>
              <TableCell $isNegative={portfolio['1w'] < 0}>{formatPercentage(portfolio['1w'])}</TableCell>
              <TableCell $isNegative={portfolio['1m'] < 0}>{formatPercentage(portfolio['1m'])}</TableCell>
              <TableCell $isNegative={portfolio['3m'] < 0}>{formatPercentage(portfolio['3m'])}</TableCell>
              <TableCell $isNegative={portfolio['6m'] < 0}>{formatPercentage(portfolio['6m'])}</TableCell>
              <TableCell $isNegative={portfolio['1y'] < 0}>{formatPercentage(portfolio['1y'])}</TableCell>
              <TableCell $isNegative={portfolio['3y'] < 0}>{formatPercentage(portfolio['3y'])}</TableCell>
              <TableCell $isNegative={portfolio['5y'] < 0}>{formatPercentage(portfolio['5y'])}</TableCell>
              <TableCell $isNegative={portfolio['10y'] < 0}>{formatPercentage(portfolio['10y'])}</TableCell>
              <TableCell $isNegative={portfolio.maxdd < 0}>{formatPercentage(portfolio.maxdd)}</TableCell>
            </TableRow>
          ))}
        </ReturnsTable>
      </Section>

      <Section>
        <SectionTitle>Monthly Returns (2019-2021)</SectionTitle>
        <ReturnsTable>
          <div style={{ display: 'grid', gridTemplateColumns: '80px 80px 80px 80px 100px repeat(7, 80px)', backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb', fontWeight: '600', color: '#374151' }}>
            <TableCell $isHeader>Year</TableCell>
            <TableCell $isHeader>Month</TableCell>
            <TableCell $isHeader>Focused</TableCell>
            <TableCell $isHeader>NIFTY50</TableCell>
            <TableCell $isHeader>Outperformance</TableCell>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </div>
          {monthlyReturns.slice(0, 24).map((monthData, index) => (
            <TableRow key={`${monthData.year}-${monthData.month}`} style={{ gridTemplateColumns: '80px 80px 80px 80px 100px repeat(7, 80px)' }}>
              <TableCell>{monthData.year}</TableCell>
              <TableCell>{monthData.month}</TableCell>
              <TableCell $isNegative={monthData.focusedReturn < 0}>{formatPercentage(monthData.focusedReturn)}</TableCell>
              <TableCell $isNegative={monthData.nifty50Return < 0}>{formatPercentage(monthData.nifty50Return)}</TableCell>
              <TableCell $isNegative={monthData.outperformance < 0}>{formatPercentage(monthData.outperformance)}</TableCell>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
            </TableRow>
          ))}
        </ReturnsTable>
      </Section>

      <Section>
        <SectionTitle>Equity curve</SectionTitle>
        <DateRange>From date: 2019-01-01 To date: 2024-04-24</DateRange>
        
        <ChartContainer>
          <ChartTitle>Portfolio Performance vs Benchmark</ChartTitle>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={equityCurveData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                stroke="#6b7280"
                fontSize={12}
                tickFormatter={(value) => {
                  const date = new Date(value);
                  return date.getFullYear().toString();
                }}
              />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip 
                labelFormatter={(value) => `Date: ${value}`}
                formatter={(value: number, name: string) => [
                  `${value.toFixed(0)}`,
                  name === 'focused' ? 'Focused' : 'NIFTY50'
                ]}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="focused" 
                stroke="#22c55e" 
                strokeWidth={2}
                dot={false}
                name="Focused"
              />
              <Line 
                type="monotone" 
                dataKey="nifty50" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={false}
                name="NIFTY50"
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer>
          <ChartTitle>Drawdown Analysis</ChartTitle>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={equityCurveData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                stroke="#6b7280"
                fontSize={12}
                tickFormatter={(value) => {
                  const date = new Date(value);
                  return date.getFullYear().toString();
                }}
              />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip 
                labelFormatter={(value) => `Date: ${value}`}
                formatter={(value: number) => [`${value.toFixed(1)}%`, 'Drawdown']}
              />
              <Area 
                type="monotone" 
                dataKey="drawdown" 
                stroke="#ef4444" 
                fill="rgba(239, 68, 68, 0.3)"
                name="Drawdown"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </Section>
    </PortfolioContainer>
  );
};

export default Portfolio;
