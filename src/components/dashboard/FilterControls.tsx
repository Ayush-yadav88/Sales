import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BarChart3, LineChart, PieChart } from "lucide-react";

interface FilterControlsProps {
  salesThreshold: number;
  onThresholdChange: (value: number) => void;
  selectedYear: number;
  onYearChange: (year: number) => void;
  chartType: "bar" | "line" | "pie";
  onChartTypeChange: (type: "bar" | "line" | "pie") => void;
}

export const FilterControls = ({
  salesThreshold,
  onThresholdChange,
  selectedYear,
  onYearChange,
  chartType,
  onChartTypeChange,
}: FilterControlsProps) => {
  const years = [2022, 2023, 2024];

  return (
    <Card className="mb-6 border-0 shadow-card glass-card animate-slide-up">
      <CardContent className="pt-6">
        <div className="grid gap-6 md:grid-cols-3">
          {/* Year Selection */}
          <div className="space-y-2">
            <Label htmlFor="year-select">Select Year</Label>
            <div className="flex gap-2">
              {years.map((year) => (
                <Button
                  key={year}
                  variant={selectedYear === year ? "default" : "outline"}
                  size="sm"
                  onClick={() => onYearChange(year)}
                  className="flex-1"
                >
                  {year}
                </Button>
              ))}
            </div>
          </div>

          {/* Sales Threshold */}
          <div className="space-y-2">
            <Label htmlFor="threshold-input">
              Sales Threshold (${(salesThreshold / 1000).toFixed(0)}K+)
            </Label>
            <Input
              id="threshold-input"
              type="number"
              min="0"
              step="10000"
              value={salesThreshold}
              onChange={(e) => onThresholdChange(Number(e.target.value))}
              className="transition-smooth"
            />
          </div>

          {/* Chart Type Selection */}
          <div className="space-y-2">
            <Label>Chart Type</Label>
            <div className="flex gap-2">
              <Button
                variant={chartType === "bar" ? "default" : "outline"}
                size="sm"
                onClick={() => onChartTypeChange("bar")}
                className="flex-1"
              >
                <BarChart3 className="mr-1 h-4 w-4" />
                Bar
              </Button>
              <Button
                variant={chartType === "line" ? "default" : "outline"}
                size="sm"
                onClick={() => onChartTypeChange("line")}
                className="flex-1"
              >
                <LineChart className="mr-1 h-4 w-4" />
                Line
              </Button>
              <Button
                variant={chartType === "pie" ? "default" : "outline"}
                size="sm"
                onClick={() => onChartTypeChange("pie")}
                className="flex-1"
              >
                <PieChart className="mr-1 h-4 w-4" />
                Pie
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
