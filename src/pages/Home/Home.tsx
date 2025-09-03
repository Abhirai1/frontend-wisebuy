"use client";

import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Search, 
  TrendingUp, 
  Shield, 
  Zap, 
  Users, 
  CheckCircle,
  ArrowRight,
  Sparkles,
  Globe,
  Info
} from "lucide-react";
import LightImage from "@/assets/home.png"
import DarkImage from "@/assets/Dark1.png"
import { useTheme } from "next-themes";
import { getProductsInfo } from "@/constants/trendingProducts";
import { useNavigate } from "react-router-dom";
import LoadingAnimation from "@/components/LoadingAnimation/LoadingAnimation";

const Home: React.FC = () => {
  const [search, setSearch] = useState("");
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!search.trim()) return;

    setLoading(true);
    try {
      const product = await getProductsInfo(search.trim());
      navigate("/product", { state: { product } });
    } catch (error) {
      console.error("Search failed: ", error);
      alert("Something went wrong while searching! 🚨");
    } finally {
      setLoading(false);
    }
  };

  const quickFeatures = [
    {
      icon: <Shield className="w-6 h-6 text-blue-500" />,
      title: "AI-Powered",
      description: "Smart analysis"
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-green-500" />,
      title: "Real-Time",
      description: "Live price tracking"
    },
    {
      icon: <Users className="w-6 h-6 text-purple-500" />,
      title: "Community",
      description: "Genuine reviews"
    },
    {
      icon: <Zap className="w-6 h-6 text-yellow-500" />,
      title: "Instant",
      description: "Quick comparison"
    }
  ];

  return (
    <>
      <LoadingAnimation isVisible={loading} />
      <div className="min-h-screen bg-background text-foreground">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <section className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 min-h-[90vh] py-20">
            <div className="space-y-8 max-w-2xl w-full">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  <Sparkles className="w-4 h-4" />
                  AI-Powered Smart Shopping
                </div>
                <h1 className="text-4xl md:text-6xl font-bold leading-tight bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
                  Find the Perfect Product at the Best Price
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  Compare products across multiple platforms, analyze reviews with AI, and make smart purchasing decisions with confidence.
                </p>
              </div>

              <form onSubmit={onSubmit} className="relative w-full">
                <div className="relative group">
                  <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-muted-foreground w-6 h-6 group-focus-within:text-primary transition-colors" />
                  <Input
                    placeholder="Search for any product... (e.g., iPhone 15, Gaming Laptop)"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-16 pr-32 text-base md:text-lg py-6 md:py-7 rounded-2xl border-2 border-border shadow-lg focus-visible:ring-4 focus-visible:ring-primary/20 focus-visible:border-primary transition-all bg-card/50 backdrop-blur-sm"
                    disabled={loading}
                  />
                  <Button
                    type="submit"
                    disabled={loading || !search.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl px-6 py-3 font-semibold disabled:opacity-50 shadow-lg hover:shadow-xl transition-all"
                  >
                    {loading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Searching...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        Search <ArrowRight className="w-4 h-4" />
                      </div>
                    )}
                  </Button>
                </div>
              </form>

              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Free to use
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-blue-500" />
                  AI-powered analysis
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-purple-500" />
                  Multiple platforms
                </div>
              </div>
            </div>

            <div className="w-full md:w-[45%] relative">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl opacity-70 group-hover:opacity-100 transition-opacity" />
                <img
                  src={theme === "dark" ? DarkImage : LightImage}
                  alt="Shopping Hero"
                  className="relative w-full h-auto object-contain dark:brightness-90 dark:contrast-110 rounded-2xl"
                />
              </div>
            </div>
          </section>

          {/* Quick Features Preview */}
          <section className="py-16 border-t border-border/50">
            <div className="text-center space-y-6 mb-12">
              <h2 className="text-2xl md:text-3xl font-bold">
                Why Choose WiseBuy?
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {quickFeatures.map((feature, index) => (
                <div key={index} className="text-center space-y-3 group">
                  <div className="flex justify-center text-primary group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 text-center">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">
                  Ready to Shop Smarter?
                </h2>
                <p className="text-lg text-muted-foreground">
                  Join thousands of users who are already making better purchasing decisions with WiseBuy.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                  onClick={() => document.querySelector('input')?.focus()}
                >
                  <Search className="w-5 h-5 mr-2" />
                  Start Searching Now
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="px-8 py-4 text-lg font-semibold rounded-xl border-2 hover:bg-card/50"
                  onClick={() => navigate("/about")}
                >
                  <Info className="w-5 h-5 mr-2" />
                  Learn More
                </Button>
              </div>

              <div className="pt-8 text-sm text-muted-foreground">
                <p>✨ Powered by Advanced AI • 🔒 Secure & Private • 🚀 Always Up-to-date</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Home;
