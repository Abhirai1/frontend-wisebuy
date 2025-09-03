import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger, DialogContent } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Star, 
  Heart, 
  ShoppingCart, 
  TrendingUp, 
  Youtube, 
  CreditCard, 
  Award, 
  Eye, 
  ExternalLink,
  ArrowLeft,
  Share2,
  Bookmark
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const platformColors: Record<string, string> = {
  Amazon: 'border-orange-500/30 bg-orange-500/5 hover:bg-orange-500/10',
  Flipkart: 'border-blue-500/30 bg-blue-500/5 hover:bg-blue-500/10',
  Meesho: 'border-pink-500/30 bg-pink-500/5 hover:bg-pink-500/10',
  Myntra: 'border-purple-500/30 bg-purple-500/5 hover:bg-purple-500/10',
};

const platformUrls: Record<string, string> = {
  Amazon: 'https://www.amazon.in/s?k=',
  Flipkart: 'https://www.flipkart.com/search?q=',
  Meesho: 'https://www.meesho.com/search?q=',
  Myntra: 'https://www.myntra.com/search?q=',
};

const ProductPage = () => {
  const navigate = useNavigate();

  const product = {
    image: 'https://plus.unsplash.com/premium_photo-1678099940967-73fe30680949?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c29ueSUyMGhlYWRwaG9uZXxlbnwwfHwwfHx8MA%3D%3D',
    title: 'Sony WH-1000XM5 Wireless Headphones',
    description: 'Industry-leading noise canceling with Dual Noise Sensor technology that delivers premium audio experience.',
    platforms: [
      {
        name: 'Amazon',
        logo: '/logos/amazon.png',
        price: '₹24,999',
        originalPrice: '₹29,999',
        bankOffer: '10% off with HDFC Cards, up to ₹1500',
        sentiment: 0.78,
        availability: 'In Stock',
        delivery: 'Free delivery by tomorrow'
      },
      {
        name: 'Flipkart',
        logo: '/logos/flipkart.png',
        price: '₹23,999',
        originalPrice: '₹28,999',
        bankOffer: 'Flat ₹1000 off on ICICI Credit Cards',
        sentiment: 0.73,
        availability: 'In Stock',
        delivery: 'Free delivery in 2-3 days'
      },
      {
        name: 'Meesho',
        logo: '/logos/meesho.png',
        price: '₹25,499',
        originalPrice: '₹30,499',
        bankOffer: '5% Cashback with MeeshoPay',
        sentiment: 0.69,
        availability: 'Limited Stock',
        delivery: 'Free delivery in 3-5 days'
      },
    ],
    overallSentiment: 0.73,
    youtubeSummary: {
      feedback:
        'Reviewers love the noise cancellation and sound quality. Slightly bulky but premium build with excellent battery life.',
      sentiment: 0.81,
      reviewCount: '2.4k reviews analyzed'
    },
  };

  const getSentimentColor = (sentiment: number) => {
    if (sentiment >= 0.8) return 'text-green-500 bg-green-500/10 border-green-500/30';
    if (sentiment >= 0.6) return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/30';
    return 'text-red-500 bg-red-500/10 border-red-500/30';
  };

  const getSentimentText = (sentiment: number) => {
    if (sentiment >= 0.8) return '😍 Excellent';
    if (sentiment >= 0.6) return '😊 Good';
    return '😕 Average';
  };

  const handleBuyNow = (platform: any) => {
    const searchQuery = encodeURIComponent(product.title);
    const platformUrl = platformUrls[platform.name];
    
    if (platformUrl) {
      // Open the platform with search query
      window.open(`${platformUrl}${searchQuery}`, '_blank', 'noopener,noreferrer');
    } else {
      // Fallback: open platform homepage
      const fallbackUrls: Record<string, string> = {
        Amazon: 'https://www.amazon.in',
        Flipkart: 'https://www.flipkart.com',
        Meesho: 'https://www.meesho.com',
        Myntra: 'https://www.myntra.com',
      };
      window.open(fallbackUrls[platform.name], '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl float-animation" />
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl float-animation" style={{ animationDelay: '1s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
        {/* Header Navigation */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate(-1)}
              className="glass-card border-primary/30 hover:glow-primary"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              🔙 Back
            </Button>
            <nav className="flex items-center gap-2 text-sm text-muted-foreground">
              <a href="/" className="hover:text-primary transition-colors">🏠 Home</a>
              <span>/</span>
              <span className="text-foreground">📱 Product Details</span>
            </nav>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="glass-card hover:glow-primary">
              <Share2 className="w-4 h-4 mr-2" />
              📤 Share
            </Button>
            <Button variant="outline" size="sm" className="glass-card hover:glow-primary">
              <Bookmark className="w-4 h-4 mr-2" />
              🔖 Save
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image Section */}
          <div className="space-y-6">
            <Card className="glass-card overflow-hidden border-2 border-primary/20 glow-primary">
              <div className="relative group">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300" 
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  <Badge variant="secondary" className="glass-card text-primary">
                    <Star className="w-3 h-3 mr-1" />
                    ⭐ Premium
                  </Badge>
                  <Badge variant="secondary" className="glass-card text-green-500">
                    🔥 Trending
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4">
                  <Badge className="glass-card bg-black/50 text-white border-0">
                    📷 360° View Available
                  </Badge>
                </div>
              </div>
            </Card>

            {/* Overall Rating Card */}
            <Card className="glass-card border-2 border-green-500/30 glow-success">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="space-y-2">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      <Award className="w-5 h-5 text-primary" />
                      🏆 Overall Rating
                    </h3>
                    <div className="flex items-center gap-3">
                      <div className="text-3xl font-bold text-gradient-primary">
                        {(product.overallSentiment * 5).toFixed(1)}
                      </div>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-5 h-5 ${i < Math.floor(product.overallSentiment * 5) 
                              ? 'text-yellow-500 fill-yellow-500' 
                              : 'text-gray-300'}`} 
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <Badge className={`px-3 py-1 border ${getSentimentColor(product.overallSentiment)}`}>
                    {getSentimentText(product.overallSentiment)}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-green-500">85%</div>
                    <div className="text-xs text-muted-foreground">👍 Would Buy Again</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-blue-500">4.2</div>
                    <div className="text-xs text-muted-foreground">⚡ Performance</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-purple-500">4.5</div>
                    <div className="text-xs text-muted-foreground">💎 Quality</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Product Details Section */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-3xl md:text-4xl font-bold text-gradient-primary line-clamp-3 break-words" title={product.title}>
                {product.title} 🎧
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed line-clamp-3">
                {product.description} ✨ Experience premium audio quality with cutting-edge technology.
              </p>
              
              <div className="flex items-center gap-4">
                <Badge className="glass-card bg-green-500/10 text-green-500 border-green-500/30">
                  ✅ Verified Product
                </Badge>
                <Badge className="glass-card bg-blue-500/10 text-blue-500 border-blue-500/30">
                  🚚 Fast Delivery
                </Badge>
                <Badge className="glass-card bg-purple-500/10 text-purple-500 border-purple-500/30">
                  🛡️ Warranty Included
                </Badge>
              </div>
            </div>

            {/* Platform Comparison */}
            <Card className="glass-card border-2 border-primary/20">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  💰 Price Comparison Across Platforms
                </h3>
                
                <Tabs defaultValue={product.platforms[0].name} className="w-full">
                  <TabsList className="grid grid-cols-3 mb-6 glass-card">
                    {product.platforms.map(p => (
                      <TabsTrigger 
                        key={p.name} 
                        value={p.name} 
                        className="data-[state=active]:bg-primary data-[state=active]:text-white"
                      >
                        {p.name}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {product.platforms.map(platform => (
                    <TabsContent value={platform.name} key={platform.name}>
                      <Card className={`border-2 card-hover transition-all duration-300 ${platformColors[platform.name]}`}>
                        <CardContent className="p-6 space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <img src={platform.logo} alt={platform.name} className="h-8 w-auto" />
                              <div>
                                <p className="font-semibold text-sm text-muted-foreground">{platform.name}</p>
                                <div className="flex items-center gap-2">
                                  <span className="text-2xl font-bold text-gradient-primary">{platform.price}</span>
                                  <span className="text-sm text-muted-foreground line-through">{platform.originalPrice}</span>
                                </div>
                              </div>
                            </div>
                            <Badge className={`px-3 py-1 border ${getSentimentColor(platform.sentiment)}`}>
                              {getSentimentText(platform.sentiment)}
                            </Badge>
                          </div>
                          
                          <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm glass-card p-3 rounded-lg">
                              <CreditCard className="w-4 h-4 text-green-500" />
                              <span>💳 {platform.bankOffer}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm glass-card p-3 rounded-lg">
                              <Eye className="w-4 h-4 text-blue-500" />
                              <span>📊 User Sentiment: {(platform.sentiment * 100).toFixed(0)}% Positive</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="flex items-center gap-1">
                                📦 {platform.availability}
                              </span>
                              <span className="flex items-center gap-1">
                                🚚 {platform.delivery}
                              </span>
                            </div>
                          </div>
                          
                          <Button 
                            className="w-full btn-premium"
                            onClick={() => handleBuyNow(platform)}
                          >
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            🛒 Buy from {platform.name}
                            <ExternalLink className="w-4 h-4 ml-2" />
                          </Button>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  ))}
                </Tabs>
              </CardContent>
            </Card>

            {/* YouTube Insights */}
            <Card className="glass-card border-2 border-red-500/30 glow-warning">
              <CardContent className="p-6 space-y-4">
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <Youtube className="w-5 h-5 text-red-500" />
                  📺 YouTube Expert Reviews & Analysis
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {product.youtubeSummary.feedback}
                </p>
                <div className="flex items-center justify-between">
                  <Badge className={`px-3 py-1 border ${getSentimentColor(product.youtubeSummary.sentiment)}`}>
                    YouTube Rating: {getSentimentText(product.youtubeSummary.sentiment)}
                  </Badge>
                  <div className="text-sm text-muted-foreground">
                    📈 {(product.youtubeSummary.sentiment * 100).toFixed(0)}% Approval • {product.youtubeSummary.reviewCount}
                  </div>
                </div>
                
                <Button variant="outline" className="w-full glass-card hover:glow-warning">
                  <Youtube className="w-4 h-4 mr-2" />
                  🎥 Watch Video Reviews
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <Button 
                variant="outline" 
                className="glass-card border-2 border-primary/30 hover:glow-primary font-semibold py-6"
              >
                <Heart className="w-5 h-5 mr-2" />
                💝 Add to Wishlist
              </Button>
              
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="btn-premium font-semibold py-6">
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    🛒 Quick Buy
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md space-y-6 glass-card border-2 border-primary/20">
                  <div className="text-center space-y-2">
                    <h3 className="text-2xl font-bold text-gradient-primary">🛍️ Choose Your Platform</h3>
                    <p className="text-muted-foreground">Select your preferred shopping platform and get redirected instantly</p>
                  </div>
                  
                  <div className="space-y-3">
                    {product.platforms.map(p => (
                      <Card
                        key={p.name}
                        className="card-hover cursor-pointer border-2 border-transparent hover:border-primary/30 hover:glow-primary transition-all"
                        onClick={() => handleBuyNow(p)}
                      >
                        <CardContent className="p-4">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                              <img src={p.logo} alt={p.name} className="h-6 w-auto" />
                              <div>
                                <p className="font-semibold">{p.name}</p>
                                <p className="text-xs text-muted-foreground">{p.bankOffer}</p>
                                <p className="text-xs text-green-500">{p.delivery}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-lg text-gradient-primary">{p.price}</p>
                              <Badge className={`text-xs ${getSentimentColor(p.sentiment)}`}>
                                {getSentimentText(p.sentiment)}
                              </Badge>
                              <p className="text-xs text-muted-foreground mt-1">{p.availability}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  
                  <div className="text-center pt-4 border-t border-border/50">
                    <p className="text-xs text-muted-foreground">
                      🔒 Secure redirect to official platform • 🛡️ Your data is protected
                    </p>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
