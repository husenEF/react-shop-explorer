import React, { useState } from "react";
import { Plus } from "lucide-react";
import type { Product } from "@/types/Product";
import { useCart } from "@/hooks/useCart";
import { Link } from "react-router";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation to detail page when clicking button
    addToCart(product);
  };

  // Fallback image if API image is broken (common with fake APIs)
  const displayImage =
    imageError || !product.images[0]
      ? "https://picsum.photos/400/400?random=" + product.id
      : product.images[0].replace(/["[\]]/g, ""); // Clean up dirty URLs often found in this API

  return (
    <Link
      to={`/product/${product.id}`}
      className="group relative flex flex-col overflow-hidden rounded-lg border bg-white hover:shadow-lg transition-all duration-300">
      <div className="aspect-square w-full overflow-hidden bg-gray-100 relative">
        <img
          src={displayImage}
          alt={product.title}
          onError={handleImageError}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-muted-foreground mb-2 capitalize">
          {product.category.name}
        </p>
        <h3 className="text-sm font-medium text-foreground line-clamp-1 mb-1">
          {product.title}
        </h3>
        <div className="mt-auto flex items-center justify-between pt-2">
          <p className="text-lg font-bold text-foreground">${product.price}</p>
          <button
            onClick={handleAddToCart}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            aria-label="Add to cart">
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
