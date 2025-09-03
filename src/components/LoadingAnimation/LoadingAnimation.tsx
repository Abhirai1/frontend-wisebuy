import React, { useState, useEffect } from 'react';
import { Search, Youtube, Database, Star, TrendingUp, CheckCircle } from 'lucide-react';

interface LoadingAnimationProps {
  isVisible: boolean;
}

const LoadingAnimation: React.FC<LoadingAnimationProps> = ({ isVisible }) => {
  const [currentStage, setCurrentStage] = useState(0);
  const [completedStages, setCompletedStages] = useState<number[]>([]);

  const stages = [
    {
      icon: Search,
      message: "Searching across multiple platforms",
      emoji: "🔍",
      duration: 2000
    },
    {
      icon: Database,
      message: "Gathering product information",
      emoji: "📊",
      duration: 2500
    },
    {
      icon: Youtube,
      message: "Analyzing YouTube reviews & comments",
      emoji: "🎥",
      duration: 3000
    },
    {
      icon: Star,
      message: "Processing sentiment analysis",
      emoji: "⭐",
      duration: 2000
    },
    {
      icon: TrendingUp,
      message: "Comparing prices & offers",
      emoji: "💰",
      duration: 1500
    },
    {
      icon: CheckCircle,
      message: "Preparing your personalized results",
      emoji: "✨",
      duration: 1000
    }
  ];

  useEffect(() => {
    if (!isVisible) {
      setCurrentStage(0);
      setCompletedStages([]);
      return;
    }

    let timeoutId: NodeJS.Timeout;
    
    const progressToNextStage = () => {
      if (currentStage < stages.length - 1) {
        setCompletedStages(prev => [...prev, currentStage]);
        setCurrentStage(prev => prev + 1);
        
        timeoutId = setTimeout(progressToNextStage, stages[currentStage + 1]?.duration || 1000);
      } else {
        setCompletedStages(prev => [...prev, currentStage]);
      }
    };

    timeoutId = setTimeout(progressToNextStage, stages[currentStage].duration);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [currentStage, isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-8 max-w-md w-full border border-gray-200 dark:border-gray-700">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Search className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Finding the best deals for you
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Please wait while we analyze the market
          </p>
        </div>

        <div className="space-y-4">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            const isCompleted = completedStages.includes(index);
            const isCurrent = currentStage === index;

            return (
              <div
                key={index}
                className={`flex items-center gap-4 p-3 rounded-lg transition-all duration-500 ${
                  isCurrent
                    ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800'
                    : isCompleted
                    ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                    : 'bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
                    isCurrent
                      ? 'bg-blue-500 text-white animate-bounce'
                      : isCompleted
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <Icon className={`w-5 h-5 ${isCurrent ? 'animate-pulse' : ''}`} />
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{stage.emoji}</span>
                    <span
                      className={`text-sm font-medium transition-colors duration-300 ${
                        isCurrent
                          ? 'text-blue-700 dark:text-blue-300'
                          : isCompleted
                          ? 'text-green-700 dark:text-green-300'
                          : 'text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {stage.message}
                    </span>
                  </div>
                  
                  {isCurrent && (
                    <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1">
                      <div className="bg-blue-500 h-1 rounded-full animate-pulse w-2/3"></div>
                    </div>
                  )}
                  
                  {isCompleted && (
                    <div className="mt-2 w-full bg-green-200 dark:bg-green-700 rounded-full h-1">
                      <div className="bg-green-500 h-1 rounded-full w-full"></div>
                    </div>
                  )}
                </div>

                {isCompleted && (
                  <div className="text-green-500 animate-bounce">
                    ✓
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 text-center">
          <div className="flex justify-center gap-2">
            {[0, 1, 2].map((dot) => (
              <div
                key={dot}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  (currentStage + dot) % 3 === 0
                    ? 'bg-blue-500 scale-125'
                    : 'bg-gray-300 dark:bg-gray-600'
                }`}
                style={{
                  animationDelay: `${dot * 0.2}s`,
                  animation: 'bounce 1s infinite'
                }}
              />
            ))}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
            This may take a few moments...
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingAnimation;
