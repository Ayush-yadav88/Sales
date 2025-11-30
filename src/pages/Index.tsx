import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, TrendingUp, Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 relative overflow-hidden">
      {/* Decorative background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-chart-3/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* Navigation */}
      <nav className="relative border-b glass-card shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-glow">
              <BarChart3 className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">SalesViz</span>
          </div>
          <Button 
            onClick={() => navigate("/dashboard")}
            className="shadow-glow transition-all duration-300 hover:scale-105"
          >
            View Dashboard
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium mb-4">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse"></div>
              Transform Data into Insights
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
                Sales Analytics
              </span>
              <span className="block mt-3 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
                Made Simple
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Visualize retail sales data across multiple years and categories with 
              <span className="text-primary font-semibold"> interactive charts</span> and 
              <span className="text-accent font-semibold"> powerful filtering</span> capabilities.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '200ms' }}>
            <Button 
              size="lg" 
              onClick={() => navigate("/dashboard")}
              className="text-lg h-14 px-8 shadow-glow transition-all duration-300 hover:scale-105 bg-gradient-to-r from-primary to-accent"
            >
              Explore Dashboard
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <div className="group p-8 rounded-2xl glass-card border-0 shadow-card transition-all duration-300 hover:shadow-glow hover:-translate-y-2 animate-scale-in" style={{ animationDelay: '300ms' }}>
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-chart-1 to-chart-2 flex items-center justify-center mb-4 mx-auto shadow-glow group-hover:scale-110 transition-transform">
                <BarChart3 className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Multiple Chart Types</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Switch between bar, line, and pie charts to visualize data in different ways
              </p>
            </div>

            <div className="group p-8 rounded-2xl glass-card border-0 shadow-card transition-all duration-300 hover:shadow-glow hover:-translate-y-2 animate-scale-in" style={{ animationDelay: '400ms' }}>
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-chart-2 to-chart-3 flex items-center justify-center mb-4 mx-auto shadow-glow group-hover:scale-110 transition-transform">
                <Filter className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Smart Filtering</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Filter data by year and sales threshold to focus on what matters most
              </p>
            </div>

            <div className="group p-8 rounded-2xl glass-card border-0 shadow-card transition-all duration-300 hover:shadow-glow hover:-translate-y-2 animate-scale-in" style={{ animationDelay: '500ms' }}>
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-chart-3 to-chart-4 flex items-center justify-center mb-4 mx-auto shadow-glow group-hover:scale-110 transition-transform">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Growth Insights</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Track year-over-year growth and category performance at a glance
              </p>
            </div>
          </div>

          {/* Data Info */}
          <div className="mt-12 p-6 rounded-2xl glass-card border-0 shadow-card animate-fade-in" style={{ animationDelay: '600ms' }}>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Dataset:</strong> Mock retail sales data inspired by Kaggle datasets • 
              <span className="text-primary font-medium">Years: 2022-2024</span> • 
              <span className="text-accent font-medium">Categories: Electronics, Clothing, Home & Sports</span>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
