// Portfolio data based on the Historical NAV Report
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

export interface EquityCurveData {
  date: string;
  focused: number;
  nifty50: number;
  drawdown: number;
}

export interface MonthlyReturn {
  year: number;
  month: string;
  focusedReturn: number;
  nifty50Return: number;
  outperformance: number;
}

export const monthlyReturns: MonthlyReturn[] = [
  { year: 2019, month: 'Jan', focusedReturn: 0.0, nifty50Return: 0.0, outperformance: 0.0 },
  { year: 2019, month: 'Feb', focusedReturn: -1.0, nifty50Return: -2.0, outperformance: 1.0 },
  { year: 2019, month: 'Mar', focusedReturn: -1.0, nifty50Return: 1.0, outperformance: -2.0 },
  { year: 2019, month: 'Apr', focusedReturn: 4.1, nifty50Return: 2.0, outperformance: 2.1 },
  { year: 2019, month: 'May', focusedReturn: 1.0, nifty50Return: 0.0, outperformance: 1.0 },
  { year: 2019, month: 'Jun', focusedReturn: 1.9, nifty50Return: 1.0, outperformance: 0.9 },
  { year: 2019, month: 'Jul', focusedReturn: 1.0, nifty50Return: 1.0, outperformance: 0.0 },
  { year: 2019, month: 'Aug', focusedReturn: 1.9, nifty50Return: 1.9, outperformance: 0.0 },
  { year: 2019, month: 'Sep', focusedReturn: 1.9, nifty50Return: 2.9, outperformance: -1.0 },
  { year: 2019, month: 'Oct', focusedReturn: 1.8, nifty50Return: 0.9, outperformance: 0.9 },
  { year: 2019, month: 'Nov', focusedReturn: 1.8, nifty50Return: 1.8, outperformance: 0.0 },
  { year: 2019, month: 'Dec', focusedReturn: 0.9, nifty50Return: 0.9, outperformance: 0.0 },
  
  { year: 2020, month: 'Jan', focusedReturn: -1.7, nifty50Return: -1.8, outperformance: 0.1 },
  { year: 2020, month: 'Feb', focusedReturn: -7.1, nifty50Return: -7.3, outperformance: 0.2 },
  { year: 2020, month: 'Mar', focusedReturn: -19.0, nifty50Return: -13.7, outperformance: -5.3 },
  { year: 2020, month: 'Apr', focusedReturn: 3.5, nifty50Return: 2.3, outperformance: 1.2 },
  { year: 2020, month: 'May', focusedReturn: 4.5, nifty50Return: 1.1, outperformance: 3.4 },
  { year: 2020, month: 'Jun', focusedReturn: 3.3, nifty50Return: 1.1, outperformance: 2.2 },
  { year: 2020, month: 'Jul', focusedReturn: 10.5, nifty50Return: 6.5, outperformance: 4.0 },
  { year: 2020, month: 'Aug', focusedReturn: 4.8, nifty50Return: 3.1, outperformance: 1.7 },
  { year: 2020, month: 'Sep', focusedReturn: 9.1, nifty50Return: 4.0, outperformance: 5.1 },
  { year: 2020, month: 'Oct', focusedReturn: 4.2, nifty50Return: 2.9, outperformance: 1.3 },
  { year: 2020, month: 'Nov', focusedReturn: 4.0, nifty50Return: 6.5, outperformance: -2.5 },
  { year: 2020, month: 'Dec', focusedReturn: 3.8, nifty50Return: 2.6, outperformance: 1.2 },
  
  { year: 2021, month: 'Jan', focusedReturn: 2.2, nifty50Return: 1.7, outperformance: 0.5 },
  { year: 2021, month: 'Feb', focusedReturn: 2.9, nifty50Return: 2.5, outperformance: 0.4 },
  { year: 2021, month: 'Mar', focusedReturn: 2.1, nifty50Return: 1.6, outperformance: 0.5 },
  { year: 2021, month: 'Apr', focusedReturn: 2.1, nifty50Return: 1.6, outperformance: 0.5 },
  { year: 2021, month: 'May', focusedReturn: 2.7, nifty50Return: 1.6, outperformance: 1.1 },
  { year: 2021, month: 'Jun', focusedReturn: 2.0, nifty50Return: 2.3, outperformance: -0.3 },
  { year: 2021, month: 'Jul', focusedReturn: 1.3, nifty50Return: 1.5, outperformance: -0.2 },
  { year: 2021, month: 'Aug', focusedReturn: 1.3, nifty50Return: 1.5, outperformance: -0.2 },
  { year: 2021, month: 'Sep', focusedReturn: 0.6, nifty50Return: 1.5, outperformance: -0.9 },
  { year: 2021, month: 'Oct', focusedReturn: 1.9, nifty50Return: 2.2, outperformance: -0.3 },
  { year: 2021, month: 'Nov', focusedReturn: 1.2, nifty50Return: 1.4, outperformance: -0.2 },
  { year: 2021, month: 'Dec', focusedReturn: 1.8, nifty50Return: 1.4, outperformance: 0.4 }
];

export const portfolioReturns: PortfolioReturn[] = [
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
  },
  {
    name: 'NIFTY50',
    ytd: -3.1,
    '1d': 0.1,
    '1w': 1.1,
    '1m': 1.4,
    '3m': 4.4,
    '6m': 16.2,
    '1y': 26.2,
    '3y': 16.0,
    '5y': 14.5,
    '10y': -1.5,
    maxdd: -38.4
  }
];

// Sample equity curve data (2019-2024) - Month on Month
export const equityCurveData: EquityCurveData[] = [
  { date: '2019-01-01', focused: 100, nifty50: 100, drawdown: 0 },
  { date: '2019-02-01', focused: 99, nifty50: 98, drawdown: -1 },
  { date: '2019-03-01', focused: 98, nifty50: 99, drawdown: -2 },
  { date: '2019-04-01', focused: 102, nifty50: 101, drawdown: 0 },
  { date: '2019-05-01', focused: 103, nifty50: 101, drawdown: 0 },
  { date: '2019-06-01', focused: 105, nifty50: 102, drawdown: 0 },
  { date: '2019-07-01', focused: 106, nifty50: 103, drawdown: 0 },
  { date: '2019-08-01', focused: 108, nifty50: 105, drawdown: 0 },
  { date: '2019-09-01', focused: 110, nifty50: 108, drawdown: 0 },
  { date: '2019-10-01', focused: 112, nifty50: 109, drawdown: 0 },
  { date: '2019-11-01', focused: 114, nifty50: 111, drawdown: 0 },
  { date: '2019-12-01', focused: 115, nifty50: 112, drawdown: 0 },
  { date: '2020-01-01', focused: 113, nifty50: 110, drawdown: -2 },
  { date: '2020-02-01', focused: 105, nifty50: 102, drawdown: -9 },
  { date: '2020-03-01', focused: 85, nifty50: 88, drawdown: -26 },
  { date: '2020-04-01', focused: 88, nifty50: 90, drawdown: -23 },
  { date: '2020-05-01', focused: 92, nifty50: 91, drawdown: -20 },
  { date: '2020-06-01', focused: 95, nifty50: 92, drawdown: -17 },
  { date: '2020-07-01', focused: 105, nifty50: 98, drawdown: -9 },
  { date: '2020-08-01', focused: 110, nifty50: 101, drawdown: -4 },
  { date: '2020-09-01', focused: 120, nifty50: 105, drawdown: 0 },
  { date: '2020-10-01', focused: 125, nifty50: 108, drawdown: 0 },
  { date: '2020-11-01', focused: 130, nifty50: 115, drawdown: 0 },
  { date: '2020-12-01', focused: 135, nifty50: 118, drawdown: 0 },
  { date: '2021-01-01', focused: 138, nifty50: 120, drawdown: 0 },
  { date: '2021-02-01', focused: 142, nifty50: 123, drawdown: 0 },
  { date: '2021-03-01', focused: 145, nifty50: 125, drawdown: 0 },
  { date: '2021-04-01', focused: 148, nifty50: 127, drawdown: 0 },
  { date: '2021-05-01', focused: 152, nifty50: 129, drawdown: 0 },
  { date: '2021-06-01', focused: 155, nifty50: 132, drawdown: 0 },
  { date: '2021-07-01', focused: 157, nifty50: 134, drawdown: 0 },
  { date: '2021-08-01', focused: 159, nifty50: 136, drawdown: 0 },
  { date: '2021-09-01', focused: 160, nifty50: 138, drawdown: 0 },
  { date: '2021-10-01', focused: 163, nifty50: 141, drawdown: 0 },
  { date: '2021-11-01', focused: 165, nifty50: 143, drawdown: 0 },
  { date: '2021-12-01', focused: 168, nifty50: 145, drawdown: 0 },
  { date: '2022-01-01', focused: 165, nifty50: 142, drawdown: -2 },
  { date: '2022-02-01', focused: 160, nifty50: 139, drawdown: -5 },
  { date: '2022-03-01', focused: 158, nifty50: 140, drawdown: -6 },
  { date: '2022-04-01', focused: 162, nifty50: 141, drawdown: -4 },
  { date: '2022-05-01', focused: 164, nifty50: 141, drawdown: -2 },
  { date: '2022-06-01', focused: 165, nifty50: 142, drawdown: -2 },
  { date: '2022-07-01', focused: 168, nifty50: 144, drawdown: 0 },
  { date: '2022-08-01', focused: 172, nifty50: 146, drawdown: 0 },
  { date: '2022-09-01', focused: 175, nifty50: 148, drawdown: 0 },
  { date: '2022-10-01', focused: 177, nifty50: 149, drawdown: 0 },
  { date: '2022-11-01', focused: 179, nifty50: 151, drawdown: 0 },
  { date: '2022-12-01', focused: 180, nifty50: 152, drawdown: 0 },
  { date: '2023-01-01', focused: 183, nifty50: 154, drawdown: 0 },
  { date: '2023-02-01', focused: 186, nifty50: 156, drawdown: 0 },
  { date: '2023-03-01', focused: 190, nifty50: 158, drawdown: 0 },
  { date: '2023-04-01', focused: 195, nifty50: 161, drawdown: 0 },
  { date: '2023-05-01', focused: 200, nifty50: 163, drawdown: 0 },
  { date: '2023-06-01', focused: 205, nifty50: 165, drawdown: 0 },
  { date: '2023-07-01', focused: 210, nifty50: 167, drawdown: 0 },
  { date: '2023-08-01', focused: 215, nifty50: 169, drawdown: 0 },
  { date: '2023-09-01', focused: 220, nifty50: 172, drawdown: 0 },
  { date: '2023-10-01', focused: 225, nifty50: 175, drawdown: 0 },
  { date: '2023-11-01', focused: 235, nifty50: 180, drawdown: 0 },
  { date: '2023-12-01', focused: 240, nifty50: 185, drawdown: 0 },
  { date: '2024-01-01', focused: 245, nifty50: 188, drawdown: 0 },
  { date: '2024-02-01', focused: 248, nifty50: 190, drawdown: 0 },
  { date: '2024-03-01', focused: 250, nifty50: 192, drawdown: 0 },
  { date: '2024-04-01', focused: 255, nifty50: 195, drawdown: 0 },
  { date: '2024-05-01', focused: 258, nifty50: 197, drawdown: 0 },
  { date: '2024-06-01', focused: 260, nifty50: 198, drawdown: 0 }
];

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund",
    excerpt: "We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions. We want to take advantage of the current higher rates to further increase the duration of the Gilt funds we hold.",
    date: "Apr 18, 2024",
    readTime: "5 min read",
    category: "Fixed Income"
  },
  {
    id: 2,
    title: "Craftsman Automation: Poised for Growth Amid Temporary Headwinds",
    excerpt: "Unlock this post by trail. Craftsman Automation excels in making precise parts for cars and machines. Amidst temporary headwinds, looks resilient with a focus on growth and innovation.",
    date: "Apr 05, 2024",
    readTime: "8 min read",
    category: "Equity Research"
  },
  {
    id: 3,
    title: "The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review",
    excerpt: "FY24 brought us a 42% gain in our CapitalMind Focused portfolio, gently outperforming the Nifty's 29%. It's been a bit of a rollercoaster, especially these last few months, but that's part of the equity investing.",
    date: "Apr 03, 2024",
    readTime: "12 min read",
    category: "Portfolio Strategy"
  },
  {
    id: 4,
    title: "A Small CAD for India, Yet Again",
    excerpt: "Yet again, India's Current Account Deficit is a mere 1.0 bn in the quarter (Dec 2023), less than levels more than a decade back, and less than 2017-18 too. Why not gold? It's not really a current account import.",
    date: "Mar 27, 2024",
    readTime: "6 min read",
    category: "Economic Analysis"
  },
  {
    id: 5,
    title: "Poonawalla Fincorp: One right step at a time",
    excerpt: "Here are some winning patterns in investing that focus on location. One such pattern is when a big company buys a struggling company, fixes old problems, and brings in the best talent to transform and fix the underperforming entity.",
    date: "Mar 25, 2024",
    readTime: "10 min read",
    category: "Equity Research"
  },
  {
    id: 6,
    title: "CM Focused: Reducing our allocation to smallcaps & increasing cash",
    excerpt: "In the last few days, we have seen increased volatility in the mid and small-cap space and expect this to continue for some time. We believe it's prudent to reduce some risk in our smallcap allocations.",
    date: "Mar 18, 2024",
    readTime: "4 min read",
    category: "Portfolio Update"
  }
];
