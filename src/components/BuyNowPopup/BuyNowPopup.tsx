import React, { useState, useEffect } from 'react';
import { 
  X, 
  Star, 
  Tag, 
  Shield, 
  Truck, 
  CreditCard,
  CheckCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface PlatformData {
  price: string | null;
  available: boolean;
  bankOffers: string[];
  urls: string[];
  rating: number | null;
  sentiment: number | null;
}

interface BuyNowPopupProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  selectedVariant: string;
  selectedColor: string;
  productImage: string;
  platform: string;
  platformData: PlatformData;
}

const BuyNowPopup: React.FC<BuyNowPopupProps> = ({
  isOpen,
  onClose,
  productName,
  selectedVariant,
  selectedColor,
  productImage,
  platform,
  platformData
}) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handlePurchase = () => {
    // Check for direct URLs first
    if (platformData.urls && platformData.urls.length > 0) {
      window.open(platformData.urls[0], '_blank', 'noopener,noreferrer');
      return;
    }

    // Fallback to search URLs for different platforms
    const searchQuery = encodeURIComponent(`${productName} ${selectedVariant} ${selectedColor}`.trim());
    const platformUrls = {
      amazon: `https://www.amazon.in/s?k=${searchQuery}`,
      flipkart: `https://www.flipkart.com/search?q=${searchQuery}`,
      myntra: `https://www.myntra.com/search?q=${searchQuery}`,
      meesho: `https://www.meesho.com/search?q=${searchQuery}`
    };

    const fallbackUrl = platformUrls[platform.toLowerCase() as keyof typeof platformUrls];
    if (fallbackUrl) {
      window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
    } else {
      console.error('No URL available for platform:', platform);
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

  const getPlatformStyles = (platform: string) => {
    const styles = {
      amazon: {
        gradient: 'from-orange-500 to-yellow-500',
        bg: 'bg-orange-50',
        border: 'border-orange-200',
        text: 'text-orange-700'
      },
      flipkart: {
        gradient: 'from-blue-500 to-blue-600',
        bg: 'bg-blue-50',
        border: 'border-blue-200',
        text: 'text-blue-700'
      },
      myntra: {
        gradient: 'from-pink-500 to-purple-600',
        bg: 'bg-pink-50',
        border: 'border-pink-200',
        text: 'text-pink-700'
      },
      meesho: {
        gradient: 'from-purple-500 to-indigo-600',
        bg: 'bg-purple-50',
        border: 'border-purple-200',
        text: 'text-purple-700'
      }
    };
    return styles[platform as keyof typeof styles] || styles.amazon;
  };

  const platformStyle = getPlatformStyles(platform);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-black transition-opacity duration-300 ${
          isAnimating ? 'opacity-50' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      
      {/* Modal */}
      <div 
        className={`relative bg-card dark:bg-card rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden transform transition-all duration-300 border border-border ${
          isAnimating ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        {/* Header with gradient */}
        <div className={`bg-gradient-to-r ${platformStyle.gradient} p-6 text-white relative overflow-hidden`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-12 -mb-12" />
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Sparkles className="w-6 h-6" />
                <span className="text-lg font-bold capitalize">{platform}</span>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <h2 className="text-2xl font-bold mb-2">Ready to Purchase?</h2>
            <p className="text-white/90">Complete your order on {platform}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 max-h-96 overflow-y-auto">
          {/* Product Summary */}
          <div className={`${platformStyle.bg} ${platformStyle.border} border rounded-2xl p-4 mb-6`}>
            <div className="flex gap-4">
              <div className="w-20 h-20 bg-white rounded-xl overflow-hidden shadow-sm flex-shrink-0">
                <img
                  src={productImage}
                  alt={productName}
                  className="w-full h-full object-contain p-2"
                  onError={(e) => {
                    e.currentTarget.src = '/api/placeholder/80/80';
                  }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-foreground mb-1 truncate">{productName}</h3>
                <p className={`text-sm ${platformStyle.text} mb-1`}>
                  <strong>Variant:</strong> {selectedVariant}
                </p>
                <p className={`text-sm ${platformStyle.text}`}>
                  <strong>Color:</strong> {selectedColor}
                </p>
              </div>
            </div>
          </div>

          {/* Price & Rating */}
          <div className="flex items-center justify-between mb-6 p-4 bg-muted/50 dark:bg-muted/30 rounded-xl border border-border">
            <div>
              <div className="text-3xl font-bold text-foreground mb-1">
                ₹{platformData.price ? parseFloat(platformData.price).toLocaleString('en-IN') : 'N/A'}
              </div>
              {platformData.rating && renderStars(platformData.rating)}
            </div>
            {platformData.sentiment && (
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                platformData.sentiment >= 80 
                  ? 'bg-green-100 text-green-800' 
                  : platformData.sentiment >= 60 
                  ? 'bg-yellow-100 text-yellow-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {platformData.sentiment}% Positive
              </div>
            )}
          </div>

          {/* Bank Offers */}
          {platformData.bankOffers && platformData.bankOffers.length > 0 && (
            <div className="mb-6">
              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Tag className="w-5 h-5 text-green-600" />
                Available Offers
              </h4>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {platformData.bankOffers.slice(0, 3).map((offer, index) => (
                  <div key={index} className="flex items-start gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-green-800">{offer}</span>
                  </div>
                ))}
                {platformData.bankOffers.length > 3 && (
                  <p className="text-sm text-muted-foreground text-center">
                    +{platformData.bankOffers.length - 3} more offers available
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <Truck className="w-6 h-6 text-blue-600 mx-auto mb-1" />
              <span className="text-xs font-medium text-blue-800">Free Delivery</span>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <Shield className="w-6 h-6 text-green-600 mx-auto mb-1" />
              <span className="text-xs font-medium text-green-800">Secure Payment</span>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <CreditCard className="w-6 h-6 text-purple-600 mx-auto mb-1" />
              <span className="text-xs font-medium text-purple-800">Easy Returns</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-muted/50 dark:bg-muted/30 border-t border-border">
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 px-6 border border-border text-foreground rounded-xl font-medium hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handlePurchase}
              disabled={!platformData.available}
              className={`flex-1 py-3 px-6 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                platformData.available
                  ? `bg-gradient-to-r ${platformStyle.gradient} text-white hover:shadow-lg transform hover:scale-105`
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
              }`}
            >
              <span>Continue to {platform}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-muted-foreground text-center mt-3">
            You'll be redirected to {platform} to complete your purchase
          </p>
        </div>
      </div>
    </div>
  );
};

export default BuyNowPopup;
