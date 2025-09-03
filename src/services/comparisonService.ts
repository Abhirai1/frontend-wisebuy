import axios from 'axios';

const API_BASE_URL = "https://backend-wisebuy.onrender.com/api/v1";

export interface ComparisonData {
  product1: ProductData;
  product2: ProductData;
  comparisonMetrics: ComparisonMetrics;
}

export interface ProductData {
  product: string;
  geminiData: {
    category: string;
    brand: string;
    corrected_name: string;
    available_on: { [key: string]: boolean };
  };
  youtubeInsights: {
    summary: string;
    rating: number;
    positive: string[];
    negative: string[];
  };
  variants: Array<{
    variant_name: string;
    colors: Array<{
      color: string;
      images: string[];
      platforms: { [key: string]: PlatformData };
    }>;
  }>;
}

export interface PlatformData {
  available: boolean;
  price: string;
  rating: number;
  sentiment: number;
  url: string;
}

export interface ComparisonMetrics {
  priceComparison: {
    product1MinPrice: number;
    product2MinPrice: number;
    priceDifference: number;
    betterValue: 'product1' | 'product2';
  };
  ratingComparison: {
    product1AvgRating: string;
    product2AvgRating: string;
    betterRated: 'product1' | 'product2';
  };
  sentimentComparison: {
    product1AvgSentiment: string;
    product2AvgSentiment: string;
    betterSentiment: 'product1' | 'product2';
  };
  youtubeComparison: {
    product1Rating: number;
    product2Rating: number;
    betterYoutubeRating: 'product1' | 'product2';
    product1PositiveCount: number;
    product2PositiveCount: number;
    product1NegativeCount: number;
    product2NegativeCount: number;
  };
}

export const compareProducts = async (
  product1: string, 
  product2: string, 
  useDummyData: boolean = false
): Promise<ComparisonData> => {
  try {
    const API_URL = `${API_BASE_URL}/comparison/compare`;
    console.log('Calling API:', API_URL);
    
    const response = await axios.post(API_URL, {
      product1: product1.trim(),
      product2: product2.trim(),
      useDummyData
    }, {
      timeout: 150000, // Increased to 2.5 minutes to match backend timeout
      headers: {
        'Content-Type': 'application/json'
      },
      // Add retry logic
      validateStatus: function (status) {
        return status >= 200 && status < 300; // Accept only 2xx status codes
      }
    });

    console.log('API Response:', response.data);

    if (response.data.success) {
      return response.data.data;
    } else {
      throw new Error(response.data.message || 'Failed to compare products');
    }
  } catch (error) {
    console.error('Error comparing products:', error);
    
    if (axios.isAxiosError(error)) {
      if (error.code === 'ECONNREFUSED') {
        throw new Error('Unable to connect to the server. Please make sure the backend is running.');
      } else if (error.response?.status === 404) {
        throw new Error('Comparison service not found. Please check the API endpoint.');
      } else if (error.response && error.response.status >= 500) {
        throw new Error('Server error occurred while comparing products. Please try again later.');
      } else if (error.message.includes('timeout') || error.code === 'ECONNABORTED') {
        throw new Error('The comparison is taking longer than expected. Please try again with simpler product names.');
      } else if (error.response?.status === 429) {
        throw new Error('Too many requests. Please wait a moment and try again.');
      }
    }
    
    throw error instanceof Error ? error : new Error('An unexpected error occurred during product comparison');
  }
};

// Test API connection
export const testApiConnection = async (): Promise<boolean> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/comparison/test`, {
      timeout: 5000
    });
    return response.data.success === true;
  } catch (error) {
    console.error('API connection test failed:', error);
    return false;
  }
};
