import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Shield, 
  Star, 
  MessageSquare, 
  Store, 
  DollarSign, 
  Smartphone,
  ChevronUp,
  Info,
  Award,
  Lock,
  Zap,
  TrendingUp
} from 'lucide-react';

interface AuthenticityData {
  title: string;
  description: string;
  formula: {
    components: Array<{
      name: string;
      weight: string;
      description: string;
      icon: string;
      calculation: string;
    }>;
    finalCalculation: string;
    bonusFactors: string[];
  };
  grades: Record<string, {
    range: string;
    meaning: string;
    color: string;
  }>;
}

const AuthenticityFormula: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [authenticityData, setAuthenticityData] = useState<AuthenticityData | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeComponent, setActiveComponent] = useState<number | null>(null);

  useEffect(() => {
    fetchAuthenticityFormula();
  }, []);

  const fetchAuthenticityFormula = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/products/authenticity-formula');
      const result = await response.json();
      if (result.success) {
        setAuthenticityData(result.data);
      }
    } catch (error) {
      console.error('Failed to fetch authenticity formula:', error);
    } finally {
      setLoading(false);
    }
  };

  const getIconComponent = (iconName: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      '⭐': <Star className="w-6 h-6" />,
      '📝': <MessageSquare className="w-6 h-6" />,
      '🏪': <Store className="w-6 h-6" />,
      '💰': <DollarSign className="w-6 h-6" />,
      '📱': <Smartphone className="w-6 h-6" />
    };
    return iconMap[iconName] || <Shield className="w-6 h-6" />;
  };

  if (loading) {
    return (
      <div className="w-full">
        <Card className="relative overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-background/50 to-secondary/10">
          <CardContent className="p-8">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-primary/20 rounded-lg w-3/4"></div>
              <div className="h-4 bg-muted/50 rounded w-full"></div>
              <div className="h-4 bg-muted/50 rounded w-5/6"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!authenticityData) return null;

  return (
    <div className="w-full">
      <Card className="relative overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-background/50 to-secondary/10 hover:shadow-2xl transition-all duration-500 group">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-0 left-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity" />
        <div className="absolute bottom-0 right-0 w-40 h-40 bg-secondary/10 rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity" />
        
        <CardContent className="relative p-8 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-xl">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                    {authenticityData.title}
                  </h2>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Lock className="w-4 h-4" />
                    <span>Proprietary Algorithm</span>
                    <div className="w-1 h-1 bg-muted-foreground rounded-full" />
                    <Award className="w-4 h-4" />
                    <span>Industry Leading</span>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">
                {authenticityData.description}
              </p>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="shrink-0 border-primary/20 hover:border-primary/40 hover:bg-primary/5"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-4 h-4 mr-2" />
                  Hide Details
                </>
              ) : (
                <>
                  <Info className="w-4 h-4 mr-2" />
                  Show Formula
                </>
              )}
            </Button>
          </div>

          {/* Quick Preview - Always Visible */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {authenticityData.formula.components.map((component, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                  activeComponent === index
                    ? 'border-primary bg-primary/5 shadow-lg scale-105'
                    : 'border-border/50 bg-card/50 hover:border-primary/30 hover:bg-card/80'
                }`}
                onMouseEnter={() => setActiveComponent(index)}
                onMouseLeave={() => setActiveComponent(null)}
              >
                <div className="text-center space-y-2">
                  <div className="flex justify-center text-primary">
                    {getIconComponent(component.icon)}
                  </div>
                  <div className="text-xs font-medium text-muted-foreground">
                    {component.name}
                  </div>
                  <div className="text-lg font-bold text-primary">
                    {component.weight}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Active Component Description */}
          {activeComponent !== null && (
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  {getIconComponent(authenticityData.formula.components[activeComponent].icon)}
                </div>
                <div className="space-y-1 flex-1">
                  <h4 className="font-semibold text-primary">
                    {authenticityData.formula.components[activeComponent].name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {authenticityData.formula.components[activeComponent].description}
                  </p>
                  <code className="text-xs bg-background/50 px-2 py-1 rounded border font-mono">
                    {authenticityData.formula.components[activeComponent].calculation}
                  </code>
                </div>
              </div>
            </div>
          )}

          {/* Expanded Details */}
          {isExpanded && (
            <div className="space-y-8 pt-6 border-t border-border/50 animate-in slide-in-from-top-4 duration-500">
              {/* Formula Breakdown */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  Algorithm Components
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {authenticityData.formula.components.map((component, index) => (
                    <div
                      key={index}
                      className="p-6 bg-card/50 border border-border/50 rounded-xl hover:shadow-lg transition-all group/item"
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/10 rounded-xl group-hover/item:bg-primary group-hover/item:text-white transition-colors">
                          {getIconComponent(component.icon)}
                        </div>
                        <div className="space-y-3 flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-lg">{component.name}</h4>
                            <span className="text-2xl font-bold text-primary">{component.weight}</span>
                          </div>
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            {component.description}
                          </p>
                          <div className="p-3 bg-background/50 rounded-lg border">
                            <code className="text-xs font-mono text-primary">
                              {component.calculation}
                            </code>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Final Calculation */}
              <div className="p-6 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 border border-primary/20 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Final Score Calculation
                </h3>
                <div className="text-center">
                  <code className="text-lg font-mono bg-background/50 px-4 py-2 rounded-lg border text-primary font-semibold">
                    {authenticityData.formula.finalCalculation}
                  </code>
                </div>
              </div>

              {/* Bonus Factors */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  Bonus Factors
                </h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {authenticityData.formula.bonusFactors.map((bonus, index) => (
                    <div
                      key={index}
                      className="p-4 bg-green-500/5 border border-green-500/20 rounded-lg text-center"
                    >
                      <span className="text-sm font-medium text-green-600 dark:text-green-400">
                        {bonus}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Grade Scale */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Authenticity Grades</h3>
                <div className="grid grid-cols-3 md:grid-cols-9 gap-2">
                  {Object.entries(authenticityData.grades).map(([grade, info]) => (
                    <div
                      key={grade}
                      className="p-3 rounded-lg text-center border transition-all hover:scale-105"
                      style={{
                        backgroundColor: `${info.color}15`,
                        borderColor: `${info.color}40`
                      }}
                    >
                      <div
                        className="text-lg font-bold mb-1"
                        style={{ color: info.color }}
                      >
                        {grade}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {info.range}
                      </div>
                      <div className="text-xs mt-1 font-medium" style={{ color: info.color }}>
                        {info.meaning}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Call to Action */}
          <div className="pt-6 border-t border-border/50">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                <span className="font-medium">Trusted by 50,000+ users</span> • Real-time analysis • Advanced AI
              </div>
              <Button
                size="sm"
                className="shadow-lg hover:shadow-xl transition-all"
                onClick={() => document.querySelector('input')?.focus()}
              >
                Try It Now
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AuthenticityFormula;
