import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { 
  Mail, 
  Phone, 
  Target, 
  Eye, 
  Info, 
  Shield, 
  TrendingUp, 
  Users, 
  Zap,
  Award,
  Clock,
  Globe,
  CheckCircle,
  Sparkles,
  ArrowRight,
  Star,
  MessageSquare,
  Store,
  DollarSign
} from "lucide-react";
import AuthenticityFormula from "@/components/AuthenticityFormula/AuthenticityFormula";

const AboutUs = () => {
  const features = [
    {
      icon: <Shield className="w-8 h-8 text-blue-500" />,
      title: "AI-Powered Analysis",
      description: "Advanced AI technology analyzes thousands of reviews and data points to give you the most accurate insights.",
      gradient: "from-blue-100 to-blue-50 dark:from-blue-900/20 dark:to-blue-800/10"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-green-500" />,
      title: "Real-Time Price Tracking",
      description: "Monitor price changes across multiple platforms and get alerts when your desired product goes on sale.",
      gradient: "from-green-100 to-green-50 dark:from-green-900/20 dark:to-green-800/10"
    },
    {
      icon: <Users className="w-8 h-8 text-purple-500" />,
      title: "Community Reviews",
      description: "Access genuine user reviews and YouTube insights to make informed purchasing decisions.",
      gradient: "from-purple-100 to-purple-50 dark:from-purple-900/20 dark:to-purple-800/10"
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      title: "Instant Comparison",
      description: "Compare products side-by-side with detailed specifications, prices, and user ratings.",
      gradient: "from-yellow-100 to-yellow-50 dark:from-yellow-900/20 dark:to-yellow-800/10"
    }
  ];

  const stats = [
    { 
      number: "50K+", 
      label: "Products Analyzed", 
      icon: <Target className="w-6 h-6" />,
      description: "Comprehensive analysis across multiple platforms"
    },
    { 
      number: "25K+", 
      label: "Happy Users", 
      icon: <Users className="w-6 h-6" />,
      description: "Trusted by shoppers worldwide"
    },
    { 
      number: "99.9%", 
      label: "Accuracy Rate", 
      icon: <Award className="w-6 h-6" />,
      description: "Industry-leading precision in product analysis"
    },
    { 
      number: "24/7", 
      label: "Real-time Updates", 
      icon: <Clock className="w-6 h-6" />,
      description: "Continuous monitoring and instant updates"
    }
  ];

  const howItWorks = [
    {
      step: "01",
      title: "Search Your Product",
      description: "Enter the name of any product you want to research and get instant results",
      icon: <Sparkles className="w-6 h-6" />,
      details: "Our smart search algorithm understands product names, models, and even descriptions to find exactly what you're looking for."
    },
    {
      step: "02", 
      title: "AI Analysis Engine",
      description: "Our proprietary AI scans multiple platforms and analyzes thousands of reviews",
      icon: <Shield className="w-6 h-6" />,
      details: "Advanced machine learning models process sentiment, authenticity, and reliability scores in real-time."
    },
    {
      step: "03",
      title: "Smart Insights",
      description: "Receive comprehensive analysis, price comparisons, and authenticity scores",
      icon: <CheckCircle className="w-6 h-6" />,
      details: "Get actionable insights with our 5-factor authenticity algorithm and detailed comparison metrics."
    }
  ];

  const authenticityComponents = [
    {
      name: "Review Quality",
      weight: "30%",
      icon: <Star className="w-5 h-5" />,
      description: "Analyzes review authenticity, depth, and helpfulness across platforms"
    },
    {
      name: "Sentiment Analysis", 
      weight: "25%",
      icon: <MessageSquare className="w-5 h-5" />,
      description: "AI-powered sentiment scoring from user reviews and comments"
    },
    {
      name: "Platform Reliability",
      weight: "20%", 
      icon: <Store className="w-5 h-5" />,
      description: "Evaluates seller credibility and platform trustworthiness"
    },
    {
      name: "Price Analysis",
      weight: "15%",
      icon: <DollarSign className="w-5 h-5" />,
      description: "Historical price tracking and market comparison analysis"
    },
    {
      name: "YouTube Insights",
      weight: "10%",
      icon: <Globe className="w-5 h-5" />,
      description: "Video review analysis and expert opinion integration"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="py-20 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
            <Info className="w-4 h-4" />
            About WiseBuy
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
            Revolutionizing Smart Shopping
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto">
            WiseBuy is your intelligent shopping companion that brings smart comparisons, real user sentiments, 
            authentic reviews, and AI-powered insights all into one elegant, trustworthy platform.
          </p>
        </section>

        {/* Vision & Mission Cards */}
        <section className="py-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className={`rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/20 dark:to-blue-800/10 border-blue-200/50 dark:border-blue-700/30 hover:shadow-xl transition-all duration-300`}>
            <CardContent className="p-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-500/10 rounded-xl">
                  <Eye className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h2 className="text-2xl font-semibold">Our Vision</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                To empower shoppers worldwide to make confident, informed buying decisions by delivering 
                authentic insights and AI-powered comparisons at their fingertips, creating a transparent 
                and trustworthy shopping ecosystem.
              </p>
            </CardContent>
          </Card>

          <Card className={`rounded-2xl bg-gradient-to-br from-green-100 to-green-50 dark:from-green-900/20 dark:to-green-800/10 border-green-200/50 dark:border-green-700/30 hover:shadow-xl transition-all duration-300`}>
            <CardContent className="p-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-500/10 rounded-xl">
                  <Target className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h2 className="text-2xl font-semibold">Our Mission</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                To be the most trusted and innovative platform for product discovery, blending cutting-edge 
                technology, transparency, and community-driven feedback to revolutionize how people shop online.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Stats Section */}
        <section className="py-20 border-t border-border/50">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Trusted by Thousands
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our platform has helped countless users make smarter purchasing decisions with confidence.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-0 space-y-4">
                  <div className="flex justify-center text-primary">
                    {stat.icon}
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-primary">
                    {stat.number}
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm md:text-base font-semibold">
                      {stat.label}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {stat.description}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              What Makes WiseBuy Special?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the future of smart shopping with our advanced features designed to give you the edge.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className={`group hover:shadow-xl transition-all duration-300 border-border/50 bg-gradient-to-br ${feature.gradient} hover:scale-105`}>
                <CardContent className="p-8 text-center space-y-4">
                  <div className="flex justify-center group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              How WiseBuy Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get started in three simple steps and transform your shopping experience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12 relative">
            {howItWorks.map((step, index) => (
              <div key={index} className="text-center space-y-6 group relative">
                <div className="relative">
                  <div className="w-20 h-20 mx-auto bg-primary/10 dark:bg-primary/20 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-lg group-hover:shadow-xl">
                    {step.icon}
                  </div>
                  <div className="absolute -top-3 -right-3 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                    {step.step}
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                  <p className="text-sm text-muted-foreground/80 italic">
                    {step.details}
                  </p>
                </div>
                {index < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[calc(100%+1.5rem)] w-12 text-primary/30 dark:text-primary/50">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Authenticity Formula Section */}
        <section className="py-20">
          <div className="text-center space-y-6 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Our Secret Sauce: Authenticity Algorithm™
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Discover how our proprietary 5-factor authentication system ensures you get the most trustworthy 
              product recommendations backed by advanced AI and machine learning.
            </p>
          </div>

          {/* Quick Formula Overview */}
          <div className="mb-12">
            <Card className="bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 border-primary/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 text-center">Authenticity Score Components</h3>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                  {authenticityComponents.map((component, index) => (
                    <div key={index} className="text-center space-y-3 group">
                      <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        {component.icon}
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold text-sm">{component.name}</h4>
                        <div className="text-2xl font-bold text-primary">{component.weight}</div>
                        <p className="text-xs text-muted-foreground">{component.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Full Authenticity Formula Component */}
          <AuthenticityFormula />
        </section>

        {/* Contact Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 via-background/50 to-purple-500/5 dark:from-primary/10 dark:via-background/50 dark:to-purple-500/10 rounded-3xl border border-border/50">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Get In Touch</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have questions, feedback, or want to partner with us? We'd love to hear from you.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <Input 
                type="text" 
                placeholder="Your Name" 
                className="col-span-1 py-6 text-base rounded-xl border-2 focus-visible:ring-4 focus-visible:ring-primary/20" 
              />
              <Input 
                type="email" 
                placeholder="Your Email" 
                className="col-span-1 py-6 text-base rounded-xl border-2 focus-visible:ring-4 focus-visible:ring-primary/20" 
              />
              <Textarea 
                placeholder="Your Message" 
                className="md:col-span-2 min-h-[150px] text-base rounded-xl border-2 focus-visible:ring-4 focus-visible:ring-primary/20" 
              />
              <Button 
                type="submit" 
                className="md:col-span-2 w-full py-6 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                <Mail className="w-5 h-5 mr-2" />
                Send Message
              </Button>
            </form>
            
            <div className="text-center space-y-4">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" /> 
                  <span className="font-medium">support@wisebuy.ai</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-primary" /> 
                  <span className="font-medium">+91 9876543210</span>
                </div>
              </div>
              <div className="pt-4 text-sm text-muted-foreground">
                <p>🚀 Response within 24 hours • 🔒 Your privacy matters • 💡 We value your feedback</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;
