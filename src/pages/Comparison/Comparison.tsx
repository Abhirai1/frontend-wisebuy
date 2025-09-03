// src/pages/Comparison/Comparison.tsx
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import type { ComparisonData } from '@/services/comparisonService';
import { compareProducts } from '@/services/comparisonService';
import { 
  Search, 
  Star, 
  ShoppingCart, 
  TrendingUp, 
  TrendingDown, 
  Award,
  MessageSquare,
  ExternalLink,
  Zap,
  Heart
} from 'lucide-react';
import LoadingAnimation from '@/components/LoadingAnimation/LoadingAnimation';

const Comparison: React.FC = () => {
  const [product1, setProduct1] = useState('');
  const [product2, setProduct2] = useState('');
  const [compareStarted, setCompareStarted] = useState(false);
  const [useDummyData, setUseDummyData] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);

  // Sample product suggestions for testing
  const productSuggestions = [
    { product1: "iPhone 15", product2: "Samsung Galaxy S24", category: "Smartphones" },
    { product1: "MacBook Air M3", product2: "Dell XPS 13", category: "Laptops" },
    { product1: "Sony WH-1000XM5", product2: "Bose QuietComfort 45", category: "Headphones" },
    { product1: "iPad Pro", product2: "Samsung Tab S9", category: "Tablets" },
  ];

  const { data: comparisonData, isLoading, error, refetch } = useQuery<ComparisonData>({
    queryKey: ['comparison', product1, product2, useDummyData],
    queryFn: () => compareProducts(product1, product2, useDummyData),
    enabled: compareStarted && product1.trim() !== '' && product2.trim() !== '',
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: (failureCount, error) => {
      // Only retry for network errors, not for server errors or timeouts
      if (error?.message?.includes('timeout') || error?.message?.includes('timed out')) {
        return failureCount < 1; // Only 1 retry for timeouts
      }
      return failureCount < 2; // Up to 2 retries for other errors
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000), // Exponential backoff
  });

  const handleCompare = () => {
    if (product1.trim() && product2.trim()) {
      setCompareStarted(true);
      setShowSuggestions(false);
      refetch();
    }
  };

  const handleSuggestionClick = (suggestion: any) => {
    setProduct1(suggestion.product1);
    setProduct2(suggestion.product2);
    setUseDummyData(true);
    setShowSuggestions(false);
    setCompareStarted(true);
  };

  const handleDummyDataToggle = () => {
    setUseDummyData(!useDummyData);
    if (compareStarted) {
      refetch();
    }
  };

  const resetComparison = () => {
    setProduct1('');
    setProduct2('');
    setCompareStarted(false);
    setUseDummyData(false);
    setShowSuggestions(true);
  };

  const getWinnerIcon = (winner: 'product1' | 'product2', currentProduct: 'product1' | 'product2') => {
    if (winner === currentProduct) {
      return <Award className="w-4 h-4 text-yellow-500" />;
    }
    return null;
  };

  const formatPrice = (price: string | number) => {
    if (!price) return 'N/A';
    let numPrice = typeof price === 'string' ? parseFloat(price) : price;
    
    // Fix for corrupted price data - if price is unreasonably high, divide by a factor
    if (numPrice > 1000000) {
      // Assume the price has extra digits and extract the reasonable price
      const priceStr = numPrice.toString();
      if (priceStr.length > 6) {
        // Extract first 5-6 digits as the actual price
        numPrice = parseFloat(priceStr.substring(0, 5));
      }
    }
    
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(numPrice);
  };

  const getEmojiForCategory = (category: string) => {
    const emojiMap: { [key: string]: string } = {
      'Smartphones': '📱',
      'Laptops': '💻',
      'Headphones': '🎧',
      'Tablets': '📲',
      'Cameras': '📷',
      'Gaming': '🎮',
      'Fashion': '👕',
      'Home': '🏠'
    };
    return emojiMap[category] || '🛍️';
  };

  const getPlatformEmoji = (platform: string) => {
    const emojiMap: { [key: string]: string } = {
      'amazon': '📦',
      'flipkart': '🛒',
      'myntra': '👗',
      'meesho': '🛍️'
    };
    return emojiMap[platform] || '🏪';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Premium Header Section */}
        <div className="text-center mb-12 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10 rounded-3xl blur-3xl -z-10"></div>
          <div className="relative z-10 bg-gradient-card rounded-2xl p-8 card-hover border border-border/50">
            <div className="flex justify-center mb-4">
              <div className="text-6xl animate-bounce">⚡</div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
              <span className="text-5xl md:text-7xl mr-3">🚀</span>
              Product Comparison
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              💎 Compare any two products to find the best deals, ratings, and insights across multiple platforms. 
              Get AI-powered analysis with YouTube reviews, cross-platform data, and comprehensive sentiment analysis! 📊
            </p>
          </div>
        </div>

        {/* Quick Suggestions */}
        {showSuggestions && !compareStarted && (
          <Card className="mb-8 bg-gradient-card border border-border/50 card-hover shadow-lg">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                ⚡ Quick Comparisons
                <Badge variant="secondary" className="ml-auto">Popular</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {productSuggestions.map((suggestion, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="p-6 h-auto flex flex-col items-start text-left card-hover border-2 hover:border-primary/50 group relative overflow-hidden"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="text-lg">⚡</div>
                    </div>
                    <Badge variant="secondary" className="mb-3 text-xs font-medium platform-badge">
                      {getEmojiForCategory(suggestion.category)} {suggestion.category}
                    </Badge>
                    <p className="font-semibold text-sm text-foreground mb-1">{suggestion.product1}</p>
                    <div className="flex items-center gap-2 my-2">
                      <div className="h-px flex-1 bg-border"></div>
                      <span className="text-xs text-muted-foreground font-medium">VS</span>
                      <div className="h-px flex-1 bg-border"></div>
                    </div>
                    <p className="font-semibold text-sm text-foreground">{suggestion.product2}</p>
                    <div className="mt-3 text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Click to compare →
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Enhanced Search Section */}
        <Card className="mb-8 bg-gradient-to-br from-card/80 via-card to-card/80 backdrop-blur-sm border border-border/50 shadow-2xl">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-xl font-semibold">
              <div className="p-2 rounded-lg bg-gradient-to-r from-primary/10 to-purple-500/10">
                <Search className="w-6 h-6 text-primary" />
              </div>
              🔍 Compare Products
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <span className="text-lg">📱</span> Product 1
                </label>
                <Input
                  placeholder="🔍 Enter first product name (e.g., iPhone 15)"
                  value={product1}
                  onChange={(e) => setProduct1(e.target.value)}
                  className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all duration-300 h-12 text-base font-medium"
                />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <span className="text-lg">🆚</span> Product 2
                </label>
                <Input
                  placeholder="🔍 Enter second product name (e.g., Samsung Galaxy S24)"
                  value={product2}
                  onChange={(e) => setProduct2(e.target.value)}
                  className="bg-background/50 backdrop-blur-sm border-border/50 focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all duration-300 h-12 text-base font-medium"
                />
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 items-center pt-6 border-t border-border/50">
              <Button 
                onClick={handleCompare}
                disabled={!product1.trim() || !product2.trim() || isLoading}
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 hover:from-blue-700 hover:via-purple-700 hover:to-blue-700 text-white font-semibold h-12 px-8 text-base rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isLoading ? (
                  <>
                    <LoadingAnimation isVisible={true} />
                    <span className="ml-2">⚡ Comparing...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5 mr-2 text-white" />
                    <span className="text-2xl mr-1">🚀</span>
                    <span className="text-white font-medium">Compare Products</span>
                  </>
                )}
              </Button>
              
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                <input
                  type="checkbox"
                  id="dummyData"
                  checked={useDummyData}
                  onChange={handleDummyDataToggle}
                  className="rounded border-input scale-125"
                />
                <label htmlFor="dummyData" className="text-sm font-medium text-foreground cursor-pointer">
                  🧪 Use demo data for testing
                </label>
              </div>

              {compareStarted && (
                <Button 
                  onClick={resetComparison}
                  variant="outline"
                  className="w-full sm:w-auto card-hover"
                >
                  🔄 Reset Comparison
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Premium Loading State */}
        {isLoading && (
          <Card className="mb-8 bg-gradient-card border border-border/50 shadow-lg">
            <CardContent className="pt-6">
              <div className="text-center py-12">
                <div className="relative mb-6">
                  <div className="absolute inset-0 animate-ping bg-primary/20 rounded-full"></div>
                  <LoadingAnimation isVisible={true} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  🔍 Analyzing Products...
                </h3>
                <p className="text-muted-foreground mb-4">
                  ⚡ Gathering data from multiple platforms and analyzing reviews
                </p>
                <div className="flex justify-center gap-2 text-sm text-muted-foreground">
                  <span className="animate-bounce">📊</span>
                  <span className="animate-bounce" style={{animationDelay: '0.1s'}}>🎯</span>
                  <span className="animate-bounce" style={{animationDelay: '0.2s'}}>💎</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Enhanced Error State */}
        {error && (
          <Card className="mb-8 border-destructive/50 bg-gradient-to-r from-destructive/5 to-destructive/10">
            <CardContent className="pt-6">
              <div className="text-center py-8">
                <div className="text-6xl mb-4">
                  {error.message?.includes('timeout') || error.message?.includes('timed out') ? '⏰' : '😞'}
                </div>
                <h3 className="text-xl font-semibold text-destructive mb-2">
                  {error.message?.includes('timeout') || error.message?.includes('timed out') 
                    ? 'Request Timed Out' 
                    : 'Oops! Something went wrong'}
                </h3>
                <p className="text-muted-foreground mb-4 max-w-md mx-auto">
                  {error instanceof Error 
                    ? error.message 
                    : 'An unexpected error occurred while comparing products'}
                </p>
                
                {/* Enhanced error suggestions */}
                <div className="bg-muted/50 rounded-lg p-4 mb-4 text-sm text-left">
                  <p className="font-medium mb-2">💡 Try these solutions:</p>
                  <ul className="text-muted-foreground space-y-1">
                    {(error.message?.includes('timeout') || error.message?.includes('timed out')) ? (
                      <>
                        <li>• Use simpler product names (e.g., "iPhone 15" instead of "iPhone 15 Pro Max 256GB")</li>
                        <li>• Enable demo data mode for faster testing</li>
                        <li>• Check your internet connection</li>
                        <li>• Try again in a few moments</li>
                      </>
                    ) : (
                      <>
                        <li>• Check your internet connection</li>
                        <li>• Verify the product names are correct</li>
                        <li>• Try using demo data mode</li>
                        <li>• Refresh the page and try again</li>
                      </>
                    )}
                  </ul>
                </div>
                
                <div className="flex gap-2 justify-center">
                  <Button 
                    onClick={handleCompare} 
                    variant="outline" 
                    className="card-hover"
                  >
                    🔄 Try Again
                  </Button>
                  
                  {!useDummyData && (
                    <Button 
                      onClick={() => {
                        setUseDummyData(true);
                        if (compareStarted) refetch();
                      }} 
                      variant="secondary" 
                      className="card-hover"
                    >
                      🧪 Use Demo Data
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Comparison Results */}
        {comparisonData && !isLoading && (
          <div className="space-y-8">
            {/* Premium Quick Comparison Metrics */}
            <Card className="bg-gradient-card border border-border/50 card-hover shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  🏆 Quick Comparison Results
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Price Winner */}
                  <div className={`text-center p-6 rounded-xl bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-2 ${
                    comparisonData.comparisonMetrics?.priceComparison?.betterValue ? 'border-green-200 dark:border-green-800' : 'border-transparent'
                  } card-hover`}>
                    <div className="text-3xl mb-3">💰</div>
                    <p className="text-sm font-medium text-green-700 dark:text-green-300 mb-2">Best Price</p>
                    <p className="font-bold text-foreground text-lg mb-1">
                      {comparisonData.comparisonMetrics?.priceComparison?.betterValue === 'product1' 
                        ? comparisonData.product1.product 
                        : comparisonData.product2.product}
                    </p>
                    <p className="text-sm font-semibold text-green-600 dark:text-green-400">
                      {formatPrice(
                        comparisonData.comparisonMetrics?.priceComparison?.betterValue === 'product1'
                          ? comparisonData.comparisonMetrics.priceComparison.product1MinPrice
                          : comparisonData.comparisonMetrics.priceComparison.product2MinPrice
                      )}
                    </p>
                    <div className="mt-2 text-xs text-green-600 dark:text-green-400">
                      💸 Best Deal
                    </div>
                  </div>

                  {/* Rating Winner */}
                  <div className={`text-center p-6 rounded-xl bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border-2 ${
                    comparisonData.comparisonMetrics?.ratingComparison?.betterRated ? 'border-yellow-200 dark:border-yellow-800' : 'border-transparent'
                  } card-hover`}>
                    <div className="text-3xl mb-3">⭐</div>
                    <p className="text-sm font-medium text-yellow-700 dark:text-yellow-300 mb-2">Best Rated</p>
                    <p className="font-bold text-foreground text-lg mb-1">
                      {comparisonData.comparisonMetrics?.ratingComparison?.betterRated === 'product1' 
                        ? comparisonData.product1.product 
                        : comparisonData.product2.product}
                    </p>
                    <p className="text-sm font-semibold text-yellow-600 dark:text-yellow-400">
                      {comparisonData.comparisonMetrics?.ratingComparison?.betterRated === 'product1'
                        ? comparisonData.comparisonMetrics.ratingComparison.product1AvgRating
                        : comparisonData.comparisonMetrics.ratingComparison.product2AvgRating} ⭐
                    </p>
                    <div className="mt-2 text-xs text-yellow-600 dark:text-yellow-400">
                      🌟 Top Rated
                    </div>
                  </div>

                  {/* Sentiment Winner */}
                  <div className={`text-center p-6 rounded-xl bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 border-2 ${
                    comparisonData.comparisonMetrics?.sentimentComparison?.betterSentiment ? 'border-pink-200 dark:border-pink-800' : 'border-transparent'
                  } card-hover`}>
                    <div className="text-3xl mb-3">💝</div>
                    <p className="text-sm font-medium text-pink-700 dark:text-pink-300 mb-2">Better Sentiment</p>
                    <p className="font-bold text-foreground text-lg mb-1">
                      {comparisonData.comparisonMetrics?.sentimentComparison?.betterSentiment === 'product1' 
                        ? comparisonData.product1.product 
                        : comparisonData.product2.product}
                    </p>
                    <p className="text-sm font-semibold text-pink-600 dark:text-pink-400">
                      {comparisonData.comparisonMetrics?.sentimentComparison?.betterSentiment === 'product1'
                        ? comparisonData.comparisonMetrics.sentimentComparison.product1AvgSentiment
                        : comparisonData.comparisonMetrics.sentimentComparison.product2AvgSentiment}% positive
                    </p>
                    <div className="mt-2 text-xs text-pink-600 dark:text-pink-400">
                      💖 Most Loved
                    </div>
                  </div>

                  {/* YouTube Winner */}
                  <div className={`text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-2 ${
                    comparisonData.comparisonMetrics?.youtubeComparison?.betterYoutubeRating ? 'border-blue-200 dark:border-blue-800' : 'border-transparent'
                  } card-hover`}>
                    <div className="text-3xl mb-3">🎥</div>
                    <p className="text-sm font-medium text-blue-700 dark:text-blue-300 mb-2">YouTube Favorite</p>
                    <p className="font-bold text-foreground text-lg mb-1">
                      {comparisonData.comparisonMetrics?.youtubeComparison?.betterYoutubeRating === 'product1' 
                        ? comparisonData.product1.product 
                        : comparisonData.product2.product}
                    </p>
                    <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                      {comparisonData.comparisonMetrics?.youtubeComparison?.betterYoutubeRating === 'product1'
                        ? comparisonData.comparisonMetrics.youtubeComparison.product1Rating
                        : comparisonData.comparisonMetrics.youtubeComparison.product2Rating}/5
                    </p>
                    <div className="mt-2 text-xs text-blue-600 dark:text-blue-400">
                      📺 Reviewer's Choice
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Product Comparison */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Product 1 */}
              <ProductCard 
                productData={comparisonData.product1} 
                productKey="product1"
                comparisonMetrics={comparisonData.comparisonMetrics}
                formatPrice={formatPrice}
                getWinnerIcon={getWinnerIcon}
                getPlatformEmoji={getPlatformEmoji}
              />

              {/* Product 2 */}
              <ProductCard 
                productData={comparisonData.product2} 
                productKey="product2"
                comparisonMetrics={comparisonData.comparisonMetrics}
                formatPrice={formatPrice}
                getWinnerIcon={getWinnerIcon}
                getPlatformEmoji={getPlatformEmoji}
              />
            </div>

            {/* Premium YouTube Reviews Comparison */}
            <Card className="bg-gradient-card border border-border/50 card-hover shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <MessageSquare className="w-6 h-6 text-primary" />
                  </div>
                  🎥 YouTube Reviews Analysis
                  <Badge variant="secondary" className="ml-auto">AI Powered</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <YouTubeInsights 
                    productName={comparisonData.product1.product}
                    youtubeData={comparisonData.product1.youtubeInsights}
                    isWinner={comparisonData.comparisonMetrics?.youtubeComparison?.betterYoutubeRating === 'product1'}
                  />
                  <YouTubeInsights 
                    productName={comparisonData.product2.product}
                    youtubeData={comparisonData.product2.youtubeInsights}
                    isWinner={comparisonData.comparisonMetrics?.youtubeComparison?.betterYoutubeRating === 'product2'}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

// Premium Product Card Component
const ProductCard: React.FC<{
  productData: any;
  productKey: 'product1' | 'product2';
  comparisonMetrics: any;
  formatPrice: (price: string | number) => string;
  getWinnerIcon: (winner: 'product1' | 'product2', currentProduct: 'product1' | 'product2') => React.ReactNode;
  getPlatformEmoji: (platform: string) => string;
}> = ({ productData, productKey, comparisonMetrics, formatPrice, getWinnerIcon, getPlatformEmoji }) => {
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  
  const currentVariant = productData.variants?.[selectedVariant];
  const currentColor = currentVariant?.colors?.[selectedColor];
  
  const isWinner = (metric: any) => {
    return metric && metric === productKey;
  };

  // Get all available platforms with prices
  const getAvailablePlatforms = () => {
    if (!currentColor?.platforms) return [];
    
    return Object.entries(currentColor.platforms)
      .filter(([_, data]: [string, any]) => data.available && data.price)
      .map(([platform, data]: [string, any]) => ({
        platform,
        data
      }));
  };

  const availablePlatforms = getAvailablePlatforms();
  
  return (
    <Card className={`bg-gradient-card border border-border/50 card-hover shadow-lg ${
      isWinner(comparisonMetrics?.priceComparison?.betterValue) || 
      isWinner(comparisonMetrics?.ratingComparison?.betterRated) ? 'winner-glow' : ''
    }`}>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className="text-xl flex-shrink-0">📱</span>
            <span className="text-lg line-clamp-2 break-words flex-1" title={productData.product}>{productData.product}</span>
          </div>
          <Badge variant="secondary" className="bg-primary/10 text-primary platform-badge flex-shrink-0 ml-2">
            ✨ {productData.geminiData?.category}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Variant Selection */}
        {productData.variants && productData.variants.length > 1 && (
          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-muted-foreground">📦 Select Variant</h4>
            <div className="flex flex-wrap gap-2">
              {productData.variants.map((variant: any, index: number) => (
                <Button
                  key={index}
                  variant={selectedVariant === index ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    setSelectedVariant(index);
                    setSelectedColor(0);
                  }}
                  className="text-xs"
                >
                  {variant.variant_name}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Color Selection */}
        {currentVariant?.colors && currentVariant.colors.length > 1 && (
          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-muted-foreground">🎨 Select Color</h4>
            <div className="flex flex-wrap gap-2">
              {currentVariant.colors.map((color: any, index: number) => (
                <Button
                  key={index}
                  variant={selectedColor === index ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedColor(index)}
                  className="text-xs"
                >
                  {color.color}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Product Image */}
        {currentColor?.images?.[0] && (
          <div className="aspect-square bg-gradient-secondary rounded-xl overflow-hidden card-hover">
            <img 
              src={currentColor.images[0]} 
              alt={`${productData.product} - ${currentColor.color}`}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/placeholder-product.png';
              }}
            />
          </div>
        )}

        {/* Platform Prices */}
        <div className="space-y-4">
          <h4 className="font-bold flex items-center gap-2 text-lg">
            <ShoppingCart className="w-5 h-5 text-primary" />
            🛒 Platform Prices
            {getWinnerIcon(comparisonMetrics?.priceComparison?.betterValue, productKey)}
          </h4>
          
          {availablePlatforms.length > 0 ? (
            availablePlatforms.map(({ platform, data }) => (
              <div key={platform} className="p-4 rounded-xl bg-gradient-secondary border border-border/50 card-hover">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{getPlatformEmoji(platform)}</span>
                      <img 
                        src={`/logos/${platform}.png`} 
                        alt={platform}
                        className="w-6 h-6 rounded platform-badge"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </div>
                    <div>
                      <p className="font-semibold capitalize text-foreground">{platform}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        {data.rating && (
                          <>
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{data.rating}</span>
                          </>
                        )}
                        {data.sentiment && (
                          <>
                            <span>•</span>
                            <span className="font-medium">{data.sentiment}% 💝</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-xl text-green-600 dark:text-green-400 price-highlight">
                      {formatPrice(data.price)}
                    </p>
                    {data.urls?.[0] && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="mt-2 card-hover hover:scale-105 transition-all duration-200"
                        onClick={() => window.open(data.urls[0], '_blank')}
                      >
                        <ExternalLink className="w-3 h-3 mr-1" />
                        🛍️ Buy Now
                      </Button>
                    )}
                  </div>
                </div>
                
                {/* Bank Offers */}
                {data.bankOffers && data.bankOffers.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-border/50">
                    <p className="text-xs font-medium text-muted-foreground mb-2">💳 Bank Offers:</p>
                    <div className="text-xs text-muted-foreground space-y-1">
                      {data.bankOffers.slice(0, 2).map((offer: string, index: number) => (
                        <p key={index} className="line-clamp-1">{offer}</p>
                      ))}
                      {data.bankOffers.length > 2 && (
                        <p className="text-primary font-medium">+{data.bankOffers.length - 2} more offers</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <div className="text-4xl mb-2">😔</div>
              <p>No pricing available for this variant/color</p>
            </div>
          )}
        </div>

        {/* Enhanced Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className={`text-center p-4 rounded-xl bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border-2 ${
            isWinner(comparisonMetrics?.ratingComparison?.betterRated) ? 'border-yellow-300 dark:border-yellow-700' : 'border-transparent'
          } card-hover`}>
            <Star className="w-6 h-6 mx-auto mb-2 text-yellow-500" />
            <p className="text-sm text-yellow-700 dark:text-yellow-300 font-medium">Avg Rating</p>
            <p className="font-bold text-lg flex items-center justify-center gap-1">
              {productKey === 'product1' 
                ? comparisonMetrics?.ratingComparison?.product1AvgRating 
                : comparisonMetrics?.ratingComparison?.product2AvgRating}
              {getWinnerIcon(comparisonMetrics?.ratingComparison?.betterRated, productKey)}
            </p>
          </div>
          
          <div className={`text-center p-4 rounded-xl bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 border-2 ${
            isWinner(comparisonMetrics?.sentimentComparison?.betterSentiment) ? 'border-pink-300 dark:border-pink-700' : 'border-transparent'
          } card-hover`}>
            <Heart className="w-6 h-6 mx-auto mb-2 text-pink-500" />
            <p className="text-sm text-pink-700 dark:text-pink-300 font-medium">Sentiment</p>
            <p className="font-bold text-lg flex items-center justify-center gap-1">
              {productKey === 'product1' 
                ? comparisonMetrics?.sentimentComparison?.product1AvgSentiment 
                : comparisonMetrics?.sentimentComparison?.product2AvgSentiment}%
              {getWinnerIcon(comparisonMetrics?.sentimentComparison?.betterSentiment, productKey)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Premium YouTube Insights Component
const YouTubeInsights: React.FC<{
  productName: string;
  youtubeData: any;
  isWinner: boolean;
}> = ({ productName, youtubeData, isWinner }) => {
  const [selectedVideo, setSelectedVideo] = useState(0);
  
  // Handle both old format (single object) and new format (array)
  const insights = Array.isArray(youtubeData) ? youtubeData : (youtubeData ? [youtubeData] : []);
  
  if (insights.length === 0) {
    return (
      <div className="space-y-4 p-6 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/20 dark:to-gray-800/20 border-2 border-transparent">
        <div className="text-center py-8">
          <div className="text-4xl mb-2">📺</div>
          <h4 className="font-bold text-lg mb-2">{productName}</h4>
          <p className="text-muted-foreground">No YouTube insights available</p>
        </div>
      </div>
    );
  }

  const currentInsight = insights[selectedVideo];
  
  return (
    <div className={`space-y-4 p-6 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-2 ${
      isWinner ? 'border-blue-300 dark:border-blue-700 winner-glow' : 'border-transparent'
    } card-hover`}>
      <div className="flex items-center justify-between">
        <h4 className="font-bold text-lg flex items-center gap-2">
          <span className="text-xl">🎥</span>
          {productName}
        </h4>
        {isWinner && <Award className="w-5 h-5 text-yellow-500" />}
      </div>
      
      {/* Video Selector */}
      {insights.length > 1 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">📹 Select Review ({insights.length} videos)</p>
          <div className="flex flex-wrap gap-1">
            {insights.map((_, index) => (
              <Button
                key={index}
                variant={selectedVideo === index ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedVideo(index)}
                className="text-xs px-2 py-1"
              >
                Video {index + 1}
              </Button>
            ))}
          </div>
        </div>
      )}
      
      {/* Current Video Info */}
      <div className="space-y-3">
        <div className="p-3 rounded-lg bg-background/50 border border-border/50">
          <div className="flex items-start gap-3">
            {currentInsight.channelLogoUrl && (
              <img 
                src={currentInsight.channelLogoUrl} 
                alt={currentInsight.channelName}
                className="w-8 h-8 rounded-full flex-shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            )}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-primary line-clamp-2" title={currentInsight.videoTitle}>
                {currentInsight.videoTitle}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                📺 {currentInsight.channelName}
              </p>
              {currentInsight.videoUrl && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs p-0 h-auto mt-1 text-primary hover:underline"
                  onClick={() => window.open(currentInsight.videoUrl, '_blank')}
                >
                  <ExternalLink className="w-3 h-3 mr-1" />
                  Watch on YouTube
                </Button>
              )}
            </div>
          </div>
        </div>
        
        {/* Summary */}
        {currentInsight.summary && (
          <div className="p-3 rounded-lg bg-secondary/50">
            <p className="text-sm font-medium text-foreground mb-2">📝 Summary</p>
            <p className="text-xs text-muted-foreground leading-relaxed">{currentInsight.summary}</p>
          </div>
        )}
      </div>
      
      {/* Positives and Negatives */}
      <div className="grid grid-cols-1 gap-4">
        {currentInsight.positives && currentInsight.positives.length > 0 && (
          <div className="p-4 rounded-lg bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
            <p className="text-sm font-bold text-green-700 dark:text-green-300 mb-2 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              ✅ Positive Points ({currentInsight.positives.length})
            </p>
            <ul className="text-xs space-y-1">
              {currentInsight.positives.slice(0, 3).map((point: string, index: number) => (
                <li key={index} className="text-green-700 dark:text-green-300 flex items-start gap-1">
                  <span className="text-green-500 mt-0.5 flex-shrink-0">•</span>
                  <span>{point}</span>
                </li>
              ))}
              {currentInsight.positives.length > 3 && (
                <li className="text-xs text-green-600 dark:text-green-400 font-medium">
                  +{currentInsight.positives.length - 3} more positive points...
                </li>
              )}
            </ul>
          </div>
        )}
        
        {currentInsight.negatives && currentInsight.negatives.length > 0 && (
          <div className="p-4 rounded-lg bg-gradient-to-r from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20">
            <p className="text-sm font-bold text-red-700 dark:text-red-300 mb-2 flex items-center gap-2">
              <TrendingDown className="w-4 h-4" />
              ⚠️ Areas for Improvement ({currentInsight.negatives.length})
            </p>
            <ul className="text-xs space-y-1">
              {currentInsight.negatives.slice(0, 3).map((point: string, index: number) => (
                <li key={index} className="text-red-700 dark:text-red-300 flex items-start gap-1">
                  <span className="text-red-500 mt-0.5 flex-shrink-0">•</span>
                  <span>{point}</span>
                </li>
              ))}
              {currentInsight.negatives.length > 3 && (
                <li className="text-xs text-red-600 dark:text-red-400 font-medium">
                  +{currentInsight.negatives.length - 3} more concerns...
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
      
      {/* Overall Stats */}
      <div className="pt-3 border-t border-border/50">
        <div className="flex justify-between items-center text-xs text-muted-foreground">
          <span>📊 {insights.length} video{insights.length > 1 ? 's' : ''} analyzed</span>
          <span>
            ✅ {currentInsight.positives?.length || 0} pros • 
            ⚠️ {currentInsight.negatives?.length || 0} cons
          </span>
        </div>
      </div>
    </div>
  );
};

export default Comparison;
