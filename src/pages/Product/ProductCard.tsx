import { Button } from "@/components/ui/button";
import React from "react";

interface PricePlatform {
  platform: string;
  price: string;
  logo: string;
}

interface ProductCardProps {
  product: {
    name: string;
    description: string;
    image: string;
    rating: number;
    prices: PricePlatform[];
    sentiment: number;
  };
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="rounded-3xl bg-card text-card-foreground ring-1 ring-border dark:ring-muted shadow-md hover:shadow-xl transition-all hover:-translate-y-1 duration-200 p-5 flex flex-col h-full">

      {/* Image */}
      <div className="w-full h-44 bg-muted/20 dark:bg-muted/40 rounded-2xl flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="object-contain h-full transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Title + Description */}
      <div className="mt-5 space-y-1">
        <h3 className="text-xl font-semibold line-clamp-2 break-words" title={product.name}>{product.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
      </div>

      {/* Rating + Sentiment */}
      <div className="flex justify-between items-center mt-3 text-sm font-medium">
        <span className="text-yellow-500">⭐ {product.rating}</span>
        <span className="text-green-500 dark:text-green-400">
          Sentiment: {product.sentiment}%
        </span>
      </div>

      {/* Prices */}
      <div className="mt-4 space-y-2">
        {product.prices.map((p) => (
          <div key={p.platform} className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
              <img
                src={p.logo}
                alt={p.platform}
                className="h-5 w-5 object-contain"
              />
              <span className="text-muted-foreground">{p.platform}</span>
            </div>
            <span className="font-semibold">{p.price}</span>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="mt-6 flex gap-2">
        {/* Buy Now - Primary */}
        <Button
          className="w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring"
        >
          Compare
        </Button>

        {/* Compare - Secondary */}
        <Button
          variant="outline"
          className="w-full rounded-xl border-muted dark:border-muted-foreground text-foreground dark:text-muted-foreground hover:bg-accent hover:text-accent-foreground"
        >
          Buy Now
        </Button>
      </div>
    </div>
  );
};
