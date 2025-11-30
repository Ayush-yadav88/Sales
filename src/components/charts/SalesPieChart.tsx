import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface SalesPieChartProps {
  data: {
    electronics: number;
    clothing: number;
    home: number;
    sports: number;
  };
  year: number;
}

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
];

export const SalesPieChart = ({ data, year }: SalesPieChartProps) => {
  const chartData = [
    { name: "Electronics", value: data.electronics },
    { name: "Clothing", value: data.clothing },
    { name: "Home", value: data.home },
    { name: "Sports", value: data.sports },
  ];

  const total = Object.values(data).reduce((sum, value) => sum + value, 0);

  return (
    <Card className="transition-all duration-300 hover:shadow-glow hover:-translate-y-1 border-0 shadow-card overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-chart-1 via-chart-4 to-chart-5"></div>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Category Distribution - {year}
          <div className="h-2 w-2 rounded-full bg-chart-4 animate-pulse"></div>
        </CardTitle>
        <CardDescription>
          Annual sales by category • Total: <span className="font-semibold text-primary">${(total / 1000).toFixed(0)}K</span>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: number) => `$${value.toLocaleString()}`}
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "var(--radius)",
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
