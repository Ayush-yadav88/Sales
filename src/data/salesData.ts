// Mock sales data inspired by Kaggle retail datasets
// Represents monthly sales figures for different product categories

export interface SalesRecord {
  month: string;
  year: number;
  electronics: number;
  clothing: number;
  home: number;
  sports: number;
  total: number;
}

export const salesData: SalesRecord[] = [
  // 2022 Data
  { month: "Jan", year: 2022, electronics: 45000, clothing: 32000, home: 28000, sports: 19000, total: 124000 },
  { month: "Feb", year: 2022, electronics: 42000, clothing: 35000, home: 26000, sports: 21000, total: 124000 },
  { month: "Mar", year: 2022, electronics: 48000, clothing: 38000, home: 30000, sports: 23000, total: 139000 },
  { month: "Apr", year: 2022, electronics: 51000, clothing: 41000, home: 32000, sports: 25000, total: 149000 },
  { month: "May", year: 2022, electronics: 55000, clothing: 44000, home: 35000, sports: 28000, total: 162000 },
  { month: "Jun", year: 2022, electronics: 58000, clothing: 47000, home: 37000, sports: 30000, total: 172000 },
  { month: "Jul", year: 2022, electronics: 62000, clothing: 50000, home: 40000, sports: 33000, total: 185000 },
  { month: "Aug", year: 2022, electronics: 59000, clothing: 48000, home: 38000, sports: 31000, total: 176000 },
  { month: "Sep", year: 2022, electronics: 56000, clothing: 45000, home: 36000, sports: 29000, total: 166000 },
  { month: "Oct", year: 2022, electronics: 61000, clothing: 49000, home: 39000, sports: 32000, total: 181000 },
  { month: "Nov", year: 2022, electronics: 70000, clothing: 55000, home: 44000, sports: 37000, total: 206000 },
  { month: "Dec", year: 2022, electronics: 82000, clothing: 62000, home: 50000, sports: 42000, total: 236000 },

  // 2023 Data (Growth year)
  { month: "Jan", year: 2023, electronics: 50000, clothing: 36000, home: 31000, sports: 22000, total: 139000 },
  { month: "Feb", year: 2023, electronics: 48000, clothing: 39000, home: 29000, sports: 24000, total: 140000 },
  { month: "Mar", year: 2023, electronics: 54000, clothing: 43000, home: 34000, sports: 26000, total: 157000 },
  { month: "Apr", year: 2023, electronics: 58000, clothing: 46000, home: 36000, sports: 29000, total: 169000 },
  { month: "May", year: 2023, electronics: 62000, clothing: 50000, home: 40000, sports: 32000, total: 184000 },
  { month: "Jun", year: 2023, electronics: 66000, clothing: 53000, home: 42000, sports: 35000, total: 196000 },
  { month: "Jul", year: 2023, electronics: 71000, clothing: 57000, home: 46000, sports: 38000, total: 212000 },
  { month: "Aug", year: 2023, electronics: 68000, clothing: 55000, home: 44000, sports: 36000, total: 203000 },
  { month: "Sep", year: 2023, electronics: 64000, clothing: 51000, home: 41000, sports: 33000, total: 189000 },
  { month: "Oct", year: 2023, electronics: 70000, clothing: 56000, home: 45000, sports: 37000, total: 208000 },
  { month: "Nov", year: 2023, electronics: 81000, clothing: 63000, home: 51000, sports: 43000, total: 238000 },
  { month: "Dec", year: 2023, electronics: 95000, clothing: 72000, home: 58000, sports: 49000, total: 274000 },

  // 2024 Data (Peak performance)
  { month: "Jan", year: 2024, electronics: 56000, clothing: 41000, home: 35000, sports: 25000, total: 157000 },
  { month: "Feb", year: 2024, electronics: 54000, clothing: 44000, home: 33000, sports: 27000, total: 158000 },
  { month: "Mar", year: 2024, electronics: 61000, clothing: 49000, home: 38000, sports: 30000, total: 178000 },
  { month: "Apr", year: 2024, electronics: 66000, clothing: 52000, home: 41000, sports: 33000, total: 192000 },
  { month: "May", year: 2024, electronics: 71000, clothing: 57000, home: 45000, sports: 37000, total: 210000 },
  { month: "Jun", year: 2024, electronics: 75000, clothing: 60000, home: 48000, sports: 40000, total: 223000 },
  { month: "Jul", year: 2024, electronics: 81000, clothing: 65000, home: 52000, sports: 44000, total: 242000 },
  { month: "Aug", year: 2024, electronics: 78000, clothing: 62000, home: 50000, sports: 41000, total: 231000 },
  { month: "Sep", year: 2024, electronics: 73000, clothing: 58000, home: 47000, sports: 38000, total: 216000 },
  { month: "Oct", year: 2024, electronics: 80000, clothing: 64000, home: 51000, sports: 42000, total: 237000 },
  { month: "Nov", year: 2024, electronics: 92000, clothing: 72000, home: 58000, sports: 49000, total: 271000 },
  { month: "Dec", year: 2024, electronics: 108000, clothing: 82000, home: 66000, sports: 56000, total: 312000 },
];

export const getYearlyData = (year: number) => {
  return salesData.filter(record => record.year === year);
};

export const getYearlyTotal = (year: number) => {
  const yearData = getYearlyData(year);
  return yearData.reduce((sum, record) => sum + record.total, 0);
};

export const getFilteredData = (minSales: number) => {
  return salesData.filter(record => record.total >= minSales);
};

export const getCategoryTotals = (year: number) => {
  const yearData = getYearlyData(year);
  return {
    electronics: yearData.reduce((sum, record) => sum + record.electronics, 0),
    clothing: yearData.reduce((sum, record) => sum + record.clothing, 0),
    home: yearData.reduce((sum, record) => sum + record.home, 0),
    sports: yearData.reduce((sum, record) => sum + record.sports, 0),
  };
};
