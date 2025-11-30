import { useState } from "react";
import { FilterControls } from "@/components/dashboard/FilterControls";
import { StatsOverview } from "@/components/dashboard/StatsOverview";
import { SalesBarChart } from "@/components/charts/SalesBarChart";
import { SalesLineChart } from "@/components/charts/SalesLineChart";
import { SalesPieChart } from "@/components/charts/SalesPieChart";
import { getYearlyData, getCategoryTotals, getFilteredData } from "@/data/salesData";

const Dashboard = () => {
  const [selectedYear, setSelectedYear] = useState(2024);
  const [salesThreshold, setSalesThreshold] = useState(0);
  const [chartType, setChartType] = useState<"bar" | "line" | "pie">("bar");

  const yearData = getYearlyData(selectedYear);
  const filteredData = salesThreshold > 0 
    ? getFilteredData(salesThreshold).filter(d => d.year === selectedYear)
    : yearData;
  const categoryTotals = getCategoryTotals(selectedYear);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-chart-3/5 rounded-full blur-3xl"></div>
      </div>
      
      {/* Header */}
      <header className="relative border-b bg-card/50 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-glow animate-float">
              <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
                Sales Analytics Dashboard
              </h1>
              <p className="text-muted-foreground mt-1 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse"></span>
                Retail sales performance across multiple product categories
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <StatsOverview year={selectedYear} />

        {/* Filter Controls */}
        <FilterControls
          salesThreshold={salesThreshold}
          onThresholdChange={setSalesThreshold}
          selectedYear={selectedYear}
          onYearChange={setSelectedYear}
          chartType={chartType}
          onChartTypeChange={setChartType}
        />

        {/* Charts Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {chartType === "bar" && (
            <>
              <SalesBarChart data={filteredData} year={selectedYear} />
              <SalesLineChart data={filteredData} year={selectedYear} />
            </>
          )}
          
          {chartType === "line" && (
            <>
              <SalesLineChart data={filteredData} year={selectedYear} />
              <SalesBarChart data={filteredData} year={selectedYear} />
            </>
          )}
          
          {chartType === "pie" && (
            <>
              <SalesPieChart data={categoryTotals} year={selectedYear} />
              <SalesBarChart data={filteredData} year={selectedYear} />
            </>
          )}
        </div>

        {/* Additional Info */}
        <div className="mt-8 rounded-2xl glass-card p-6 border-0 shadow-card animate-fade-in">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-lg">About This Data</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This dashboard displays mock retail sales data inspired by Kaggle datasets, showing
                performance across four product categories: <span className="text-chart-1 font-medium">Electronics</span>, <span className="text-chart-2 font-medium">Clothing</span>, <span className="text-chart-3 font-medium">Home</span>, and <span className="text-chart-4 font-medium">Sports</span>.
                Data spans 2022-2024 with monthly granularity. Use the filters above to explore
                different years, set sales thresholds, and switch between visualization types.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
