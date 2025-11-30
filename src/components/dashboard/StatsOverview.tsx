import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, DollarSign, ShoppingCart, Package } from "lucide-react";
import { getYearlyTotal } from "@/data/salesData";

interface StatsOverviewProps {
  year: number;
}

export const StatsOverview = ({ year }: StatsOverviewProps) => {
  const currentYearTotal = getYearlyTotal(year);
  const previousYearTotal = getYearlyTotal(year - 1);
  const growth = previousYearTotal > 0 
    ? ((currentYearTotal - previousYearTotal) / previousYearTotal * 100).toFixed(1)
    : 0;

  const stats = [
    {
      title: "Total Sales",
      value: `$${(currentYearTotal / 1000).toFixed(0)}K`,
      icon: DollarSign,
      description: `${year} annual revenue`,
    },
    {
      title: "Growth Rate",
      value: `${growth}%`,
      icon: TrendingUp,
      description: "Year over year",
    },
    {
      title: "Avg Monthly",
      value: `$${(currentYearTotal / 12 / 1000).toFixed(0)}K`,
      icon: ShoppingCart,
      description: "Average per month",
    },
    {
      title: "Categories",
      value: "4",
      icon: Package,
      description: "Product lines",
    },
  ];

  const gradients = [
    "from-blue-500/10 to-cyan-500/10",
    "from-cyan-500/10 to-emerald-500/10", 
    "from-emerald-500/10 to-yellow-500/10",
    "from-purple-500/10 to-pink-500/10",
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
      {stats.map((stat, index) => (
        <Card 
          key={index} 
          className={`relative overflow-hidden transition-all duration-300 hover:shadow-glow hover:-translate-y-1 border-0 shadow-card animate-fade-in bg-gradient-to-br ${gradients[index]}`}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <stat.icon className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {stat.value}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {stat.description}
            </p>
          </CardContent>
          <div className="absolute -right-8 -bottom-8 opacity-10">
            <stat.icon className="h-24 w-24" />
          </div>
        </Card>
      ))}
    </div>
  );
};
