import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface SalesBarChartProps {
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

export const SalesBarChart = ({ data, year }: SalesBarChartProps) => {
  const title = year ? `Monthly Sales - ${year}` : "Monthly Sales";
  const total = data.reduce((sum, item) => sum + item.total, 0);
  
  return (
    <Card className="transition-all duration-300 hover:shadow-glow hover:-translate-y-1 border-0 shadow-card overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-chart-1 via-chart-2 to-chart-3"></div>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {title}
          <div className="h-2 w-2 rounded-full bg-accent animate-pulse"></div>
        </CardTitle>
        <CardDescription>
          Sales breakdown by category • Total: <span className="font-semibold text-primary">${(total / 1000).toFixed(0)}K</span>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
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
            <Bar dataKey="electronics" fill="hsl(var(--chart-1))" radius={[8, 8, 0, 0]} />
            <Bar dataKey="clothing" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
            <Bar dataKey="home" fill="hsl(var(--chart-3))" radius={[8, 8, 0, 0]} />
            <Bar dataKey="sports" fill="hsl(var(--chart-4))" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
