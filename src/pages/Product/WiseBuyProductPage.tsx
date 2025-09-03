import { useEffect, useState } from 'react';
import { 
  Star, 
  ChevronLeft, 
  ChevronRight,
  ThumbsUp,
  ThumbsDown,
  Youtube,
  ExternalLink,
  Tag,
  Smartphone,
  Palette,
  Database,
  HardDrive,
  ShoppingBag,
  Share2,
  Check,
  ArrowLeft,
  Search,
  TrendingUp,
  Award,
  Heart
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import BuyNowPopup from '@/components/BuyNowPopup/BuyNowPopup';

interface ProductData {
  product: string;
  variants: Array<{
    variant_name: string;
    colors: Array<{
      color: string;
      images: string[];
      platforms: {
        [key: string]: {
          price: string | null;
          available: boolean;
          bankOffers: string[];
          urls: string[];
          rating: number | null;
          sentiment: number | null;
        };
      };
      visuals: any;
    }>;
  }>;
  geminiData: {
    corrected_name: string;
    category: string;
    available_on: {
      [key: string]: boolean;
    };
  };
  youtubeInsights: Array<{
    videoTitle: string;
    videoUrl: string;
    channelName: string;
    channelLogoUrl: string | null;
    summary: string;
    positives: string[];
    negatives: string[];
  }>;
}

const ProductDetailsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const productData: ProductData | null = location.state?.product;

  const [selectedVariant, setSelectedVariant] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showBuyNowPopup, setShowBuyNowPopup] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);

  useEffect(() => {
    if (!productData) {
      setError("Product data not found. Please search again.");
    }
  }, [productData]);

  // Handle case where no product data is available - Show premium welcome screen
  if (error || !productData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900">
        {/* Premium Welcome Screen */}
        <div className="container mx-auto px-4 py-8">
          {/* Header with Navigation */}
          <div className="flex items-center justify-between mb-8">
            <button 
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
          </div>

          {/* Main Welcome Content */}
          <div className="max-w-6xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-6">
                <Star className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">Smart Product Discovery</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-slate-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent mb-6">
                Discover Amazing Products
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                Start your search journey to find the best products across multiple platforms with intelligent price comparison and reviews.
              </p>

              {/* Quick Search */}
              <div className="max-w-md mx-auto mb-12">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search for any product..."
                    className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-transparent bg-white/50 dark:bg-slate-800/50 backdrop-blur-md focus:border-blue-500 focus:outline-none transition-all text-lg"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const query = e.currentTarget.value.trim();
                        if (query) {
                          navigate('/', { state: { searchQuery: query } });
                        }
                      }
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="group p-6 rounded-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-white/20 hover:bg-white/70 dark:hover:bg-slate-800/70 transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Smart Comparison</h3>
                <p className="text-muted-foreground text-sm">
                  Compare prices across Amazon, Flipkart, Meesho, and Myntra instantly
                </p>
              </div>

              <div className="group p-6 rounded-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-white/20 hover:bg-white/70 dark:hover:bg-slate-800/70 transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Best Deals</h3>
                <p className="text-muted-foreground text-sm">
                  Find the lowest prices with exclusive offers and bank discounts
                </p>
              </div>

              <div className="group p-6 rounded-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-white/20 hover:bg-white/70 dark:hover:bg-slate-800/70 transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-red-500 rounded-xl flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Trusted Reviews</h3>
                <p className="text-muted-foreground text-sm">
                  Get AI-powered sentiment analysis from real customer reviews
                </p>
              </div>
            </div>

            {/* Popular Categories */}
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-6">Popular Categories</h2>
              <div className="flex flex-wrap gap-3 justify-center">
                {[
                  { name: 'Smartphones', icon: '📱' },
                  { name: 'Laptops', icon: '💻' },
                  { name: 'Headphones', icon: '🎧' },
                  { name: 'Watches', icon: '⌚' },
                  { name: 'Cameras', icon: '📷' },
                  { name: 'Gaming', icon: '🎮' },
                  { name: 'Fashion', icon: '👕' },
                  { name: 'Home & Kitchen', icon: '🏠' }
                ].map((category) => (
                  <button
                    key={category.name}
                    onClick={() => navigate('/', { state: { searchQuery: category.name } })}
                    className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-white/20 hover:bg-white/70 dark:hover:bg-slate-800/70 transition-all duration-300 hover:scale-105"
                  >
                    <span className="text-lg">{category.icon}</span>
                    <span className="text-sm font-medium">{category.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center mt-12">
              <button 
                onClick={() => navigate("/")}
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <Search className="w-5 h-5" />
                Start Searching Now
                <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentVariant = productData.variants[selectedVariant];
  const currentColor = currentVariant?.colors[selectedColor];
  const currentImages = currentColor?.images || [];

  const handleBuyNow = (platform: string) => {
    setSelectedPlatform(platform);
    setShowBuyNowPopup(true);
  };

  const handleShare = async () => {
    const url = window.location.href;
    const title = `Check out ${productData.product} on WiseBuy`;
    
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch (error) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (error) {
        console.error('Failed to copy to clipboard');
      }
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= Math.floor(rating)
                ? 'fill-yellow-400 text-yellow-400'
                : star - 0.5 <= rating
                ? 'fill-yellow-400/50 text-yellow-400'
                : 'text-muted-foreground'
            }`}
          />
        ))}
        <span className="text-sm text-muted-foreground ml-1">({rating})</span>
      </div>
    );
  };

  const getColorDot = (colorName: string) => {
    const colorMap: { [key: string]: string } = {
      'Marshmallow Blue': 'bg-blue-400',
      'Hot Pink': 'bg-pink-500',
      'Pristine Glass': 'bg-slate-200 dark:bg-slate-600',
      'Forest Green': 'bg-green-500',
      'Forest Blue': 'bg-blue-700',
      'Celadon Marble': 'bg-green-300',
    };
    return colorMap[colorName] || 'bg-muted';
  };

  const getPlatformLogo = (platform: string) => {
    const platformStyles: { [key: string]: string } = {
      amazon: 'text-orange-500',
      flipkart: 'text-blue-600',
      myntra: 'text-pink-600',
      meesho: 'text-purple-600'
    };
    
    return (
      <div className={`${platformStyles[platform] || 'text-muted-foreground'} font-bold text-sm capitalize`}>
        {platform}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card shadow-sm border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate("/")}
                className="p-2 hover:bg-accent rounded-full transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-foreground" />
              </button>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-foreground line-clamp-2 break-words">{productData.product}</h1>
                <p className="text-muted-foreground flex items-center gap-2 text-sm">
                  <Smartphone className="w-4 h-4" />
                  {productData.geminiData?.category || 'Product'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={handleShare}
                className="p-3 rounded-full border border-border text-muted-foreground hover:bg-accent hover:text-foreground transition-colors relative"
              >
                {copied ? <Check className="w-5 h-5 text-green-600" /> : <Share2 className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-12">
          {/* Images Section - Takes 1 column */}
          <div className="lg:col-span-1 space-y-6">
            <div className="sticky top-24">
              <div className="relative group">
                <div className="aspect-[4/5] bg-card rounded-3xl shadow-lg overflow-hidden border border-border group-hover:shadow-xl transition-shadow duration-300">
                  {currentImages.length > 0 ? (
                    <img
                      src={currentImages[selectedImage]}
                      alt={`${productData.product} in ${currentColor?.color || 'default color'}`}
                      className="w-full h-full object-contain p-4 md:p-6 transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.src = '/api/placeholder/400/500';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-muted">
                      <div className="text-center">
                        <Smartphone className="w-16 h-16 text-muted-foreground mx-auto mb-2" />
                        <p className="text-muted-foreground text-sm">No image available</p>
                      </div>
                    </div>
                  )}
                </div>
                {currentImages.length > 1 && (
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => setSelectedImage(Math.max(0, selectedImage - 1))}
                      disabled={selectedImage === 0}
                      className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white disabled:opacity-50 transition-all"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => setSelectedImage(Math.min(currentImages.length - 1, selectedImage + 1))}
                      disabled={selectedImage === currentImages.length - 1}
                      className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white disabled:opacity-50 transition-all"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Thumbnail Images */}
              {currentImages.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mt-4">
                  {currentImages.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-14 h-14 md:w-16 md:h-16 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                        selectedImage === index 
                          ? 'border-blue-500 ring-2 ring-blue-200 shadow-md' 
                          : 'border-border hover:border-muted-foreground hover:shadow-sm'
                      }`}
                    >
                      <img 
                        src={image} 
                        alt="" 
                        className="w-full h-full object-contain p-1"
                        onError={(e) => {
                          e.currentTarget.src = '/api/placeholder/64/64';
                        }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Product Info Section - Takes 2 columns */}
          <div className="lg:col-span-1 xl:col-span-2 space-y-6 md:space-y-8">
            {/* Variant Selection */}
            {productData.variants && productData.variants.length > 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Database className="w-5 h-5 text-blue-600" />
                  Storage Options
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {productData.variants.map((variant, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedVariant(index);
                        setSelectedColor(0);
                        setSelectedImage(0);
                      }}
                      className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                        selectedVariant === index
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30 shadow-sm'
                          : 'border-border hover:border-muted-foreground bg-card hover:shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <HardDrive className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                          <span 
                            className="font-medium text-foreground line-clamp-2 break-words" 
                            title={variant.variant_name}
                          >
                            {variant.variant_name}
                          </span>
                        </div>
                        {selectedVariant === index && (
                          <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse flex-shrink-0"></div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color Selection */}
            {currentVariant?.colors && currentVariant.colors.length > 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Palette className="w-5 h-5 text-purple-600" />
                  Color Options
                </h3>
                <div className="flex gap-3 flex-wrap">
                  {currentVariant.colors.map((color, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedColor(index);
                        setSelectedImage(0);
                      }}
                      className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 ${
                        selectedColor === index
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30 shadow-sm'
                          : 'border-border hover:border-muted-foreground bg-card hover:shadow-sm'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full border-2 border-white shadow-md ${getColorDot(color.color)}`}></div>
                      <span className="font-medium text-sm text-foreground">{color.color}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Platform Offers */}
            {currentColor && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Platform Availability & Offers</h3>
                
                <div className="grid gap-4">
                  {Object.entries(currentColor.platforms).map(([platform, data]) => (
                    <div key={platform} className="bg-card rounded-2xl border border-border shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
                      <div className="p-4 md:p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            {getPlatformLogo(platform)}
                            <div className="flex items-center gap-2 flex-wrap min-w-0">
                              {data.available ? (
                                <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs font-medium rounded-full flex-shrink-0">
                                  ✓ Available
                                </span>
                              ) : (
                                <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 text-xs font-medium rounded-full flex-shrink-0">
                                  ✗ Out of Stock
                                </span>
                              )}
                              {data.sentiment && (
                                <span className={`px-2 py-1 text-xs font-medium rounded-full flex-shrink-0 ${
                                  data.sentiment >= 80 
                                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' 
                                    : data.sentiment >= 60 
                                    ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300' 
                                    : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
                                }`}>
                                  {data.sentiment}% ❤️
                                </span>
                              )}
                            </div>
                          </div>
                          
                          {data.available && data.price && (
                            <div className="text-right flex-shrink-0 ml-4">
                              <div className="text-xl md:text-2xl font-bold text-foreground mb-1">
                                ₹{(parseFloat(data.price) / 100).toLocaleString('en-IN')}
                              </div>
                              {data.rating && (
                                <div className="flex items-center justify-end">
                                  {renderStars(data.rating)}
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {data.available && (
                          <>
                            {/* All Bank Offers */}
                            {data.bankOffers && data.bankOffers.length > 0 && (
                              <div className="mb-4">
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground mb-3">
                                  <Tag className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0" />
                                  <span>Special Offers ({data.bankOffers.length})</span>
                                </div>
                                <div className="space-y-2 max-h-60 overflow-y-auto">
                                  {data.bankOffers.map((offer, index) => (
                                    <div key={index} className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 border border-green-200 dark:border-green-800/30 rounded-lg p-3">
                                      <div className="flex items-start gap-2">
                                        <Tag className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                                        <div className="min-w-0 flex-1">
                                          <span 
                                            className="text-sm text-foreground leading-relaxed break-words"
                                            title={typeof offer === 'string' ? offer : (offer as any)?.description || (offer as any)?.type || 'Special offer available'}
                                          >
                                            {typeof offer === 'string' ? offer : (offer as any)?.description || (offer as any)?.type || 'Special offer available'}
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                            
                            {/* Action Buttons */}
                            <div className="flex gap-3">
                              <button 
                                onClick={() => handleBuyNow(platform)}
                                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 px-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 shadow-sm hover:shadow-md transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                              >
                                <ShoppingBag className="w-4 h-4 flex-shrink-0" />
                                <span className="truncate">Buy Now</span>
                              </button>
                              
                              {data.urls && data.urls.length > 0 && (
                                <a 
                                  href={data.urls[0]} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="px-4 py-3 border border-border text-foreground rounded-xl font-medium hover:bg-muted transition-all flex items-center justify-center gap-2 flex-shrink-0"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                  <span className="hidden sm:inline">Visit</span>
                                </a>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* YouTube Insights - Horizontal Carousel */}
        {Array.isArray(productData.youtubeInsights) && productData.youtubeInsights.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                  <Youtube className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">YouTube Reviews</h3>
                  <p className="text-sm text-muted-foreground">Curated transcripts from top channels ({productData.youtubeInsights.length} videos)</p>
                </div>
              </div>
              
              {/* Navigation indicators */}
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setCurrentReviewIndex(Math.max(0, currentReviewIndex - 1))}
                  disabled={currentReviewIndex === 0}
                  className="p-2 rounded-full border border-border text-muted-foreground hover:bg-accent hover:text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex gap-1">
                  {productData.youtubeInsights.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentReviewIndex(idx)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        idx === currentReviewIndex 
                          ? 'bg-red-500 w-6' 
                          : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                      }`}
                    />
                  ))}
                </div>
                <button 
                  onClick={() => setCurrentReviewIndex(Math.min(productData.youtubeInsights.length - 1, currentReviewIndex + 1))}
                  disabled={currentReviewIndex === productData.youtubeInsights.length - 1}
                  className="p-2 rounded-full border border-border text-muted-foreground hover:bg-accent hover:text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Single Review Card with Smooth Transition */}
            <div className="relative overflow-hidden rounded-2xl">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentReviewIndex * 100}%)` }}
              >
                {productData.youtubeInsights.map((vid, idx) => (
                  <div key={idx} className="w-full flex-shrink-0">
                    <div className="bg-gradient-to-br from-white via-red-50/30 to-pink-50/50 dark:from-slate-900 dark:via-red-950/20 dark:to-pink-950/30 rounded-2xl border border-red-200/50 dark:border-red-800/30 shadow-lg overflow-hidden">
                      <div className="p-6 md:p-8">
                        {/* Channel Header */}
                        <div className="flex items-center gap-4 mb-6">
                          {vid.channelLogoUrl ? (
                            <img 
                              src={vid.channelLogoUrl} 
                              alt={vid.channelName} 
                              className="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-red-200 dark:border-red-800 shadow-sm" 
                            />
                          ) : (
                            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center border-2 border-red-200 dark:border-red-800">
                              <Youtube className="w-6 h-6 md:w-8 md:h-8 text-red-600 dark:text-red-400" />
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <a 
                              href={vid.videoUrl} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="font-bold text-lg md:text-xl text-foreground hover:text-red-600 dark:hover:text-red-400 transition-colors line-clamp-2 leading-tight"
                              title={vid.videoTitle}
                            >
                              {vid.videoTitle}
                            </a>
                            <div className="flex items-center gap-2 mt-2">
                              <p className="text-sm text-muted-foreground font-medium">{vid.channelName}</p>
                              <ExternalLink className="w-4 h-4 text-muted-foreground" />
                            </div>
                          </div>
                        </div>

                        {/* Summary */}
                        {vid.summary && (
                          <div className="mb-6">
                            <h4 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              Summary
                            </h4>
                            <div className="p-4 rounded-xl bg-white/60 dark:bg-slate-800/50 border border-blue-200/50 dark:border-blue-800/30">
                              <p className="text-sm text-foreground leading-relaxed">{vid.summary}</p>
                            </div>
                          </div>
                        )}

                        {/* Positives and Negatives */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                          <div className="space-y-3">
                            <h4 className="text-lg font-semibold text-green-700 dark:text-green-400 flex items-center gap-2">
                              <ThumbsUp className="w-5 h-5" />
                              Positives ({vid.positives?.length || 0})
                            </h4>
                            {vid.positives && vid.positives.length > 0 ? (
                              <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                                {vid.positives.map((p, i) => (
                                  <div key={i} className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/30 rounded-lg">
                                    <span className="text-sm text-foreground leading-relaxed break-words">
                                      {p}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className="text-sm text-muted-foreground italic">No positive points mentioned</p>
                            )}
                          </div>
                          
                          <div className="space-y-3">
                            <h4 className="text-lg font-semibold text-red-700 dark:text-red-400 flex items-center gap-2">
                              <ThumbsDown className="w-5 h-5" />
                              Negatives ({vid.negatives?.length || 0})
                            </h4>
                            {vid.negatives && vid.negatives.length > 0 ? (
                              <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                                {vid.negatives.map((n, i) => (
                                  <div key={i} className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/30 rounded-lg">
                                    <span className="text-sm text-foreground leading-relaxed break-words">
                                      {n}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className="text-sm text-muted-foreground italic">No negative points mentioned</p>
                            )}
                          </div>
                        </div>

                        {/* Video Link */}
                        <div className="mt-6 pt-4 border-t border-border">
                          <a 
                            href={vid.videoUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                          >
                            <Youtube className="w-4 h-4" />
                            Watch on YouTube
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Swipe Indicators */}
            <div className="flex justify-center mt-4 md:hidden">
              <div className="flex gap-2">
                {productData.youtubeInsights.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentReviewIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      idx === currentReviewIndex 
                        ? 'bg-red-500 w-6' 
                        : 'bg-muted-foreground/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Buy Now Popup */}
      {currentColor && selectedPlatform && productData && (
        <BuyNowPopup
          isOpen={showBuyNowPopup}
          onClose={() => setShowBuyNowPopup(false)}
          productName={productData.product}
          selectedVariant={currentVariant?.variant_name || ''}
          selectedColor={currentColor.color}
          productImage={currentImages[selectedImage] || currentImages[0] || ''}
          platform={selectedPlatform}
          platformData={currentColor.platforms[selectedPlatform]}
        />
      )}
    </div>
  );
};

export default ProductDetailsPage;