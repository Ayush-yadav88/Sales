import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface SalesLineChartProps {
  data: Array<{
    month: string;
    year: number;
    electronics: number;
    clothing: number;
    home: number;
    sports: number;
    total: number;
  }>;
  year?: number;
}

export const SalesLineChart = ({ data, year }: SalesLineChartProps) => {
  const title = year ? `Sales Trends - ${year}` : "Sales Trends";
  const total = data.reduce((sum, item) => sum + item.total, 0);
  
  return (
    <Card className="transition-all duration-300 hover:shadow-glow hover:-translate-y-1 border-0 shadow-card overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-chart-2 via-chart-3 to-chart-4"></div>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {title}
          <div className="h-2 w-2 rounded-full bg-chart-2 animate-pulse"></div>
        </CardTitle>
        <CardDescription>
          Category performance over time • Total: <span className="font-semibold text-primary">${(total / 1000).toFixed(0)}K</span>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis 
              dataKey="month" 
              tick={{ fill: "hsl(var(--muted-foreground))" }}
            />
            <YAxis 
              tick={{ fill: "hsl(var(--muted-foreground))" }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
            />
            <Tooltip 
              formatter={(value: number) => `$${value.toLocaleString()}`}
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "var(--radius)",
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="electronics" 
              stroke="hsl(var(--chart-1))" 
              strokeWidth={2}
              dot={{ fill: "hsl(var(--chart-1))", r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="clothing" 
              stroke="hsl(var(--chart-2))" 
              strokeWidth={2}
              dot={{ fill: "hsl(var(--chart-2))", r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="home" 
              stroke="hsl(var(--chart-3))" 
              strokeWidth={2}
              dot={{ fill: "hsl(var(--chart-3))", r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="sports" 
              stroke="hsl(var(--chart-4))" 
              strokeWidth={2}
              dot={{ fill: "hsl(var(--chart-4))", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
