import React, { useState } from "react";
import { ArrowLeft, ShoppingCart, Loader2, AlertCircle } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { useCart } from "@/hooks/useCart";
import { useQuery } from "@tanstack/react-query";
import { fetchProductById } from "@/services/api";

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [imageError, setImageError] = useState(false);

  const {
    data: product,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Product not found</h2>
        <p className="text-muted-foreground mb-6">
          The product you are looking for does not exist or has been removed.
        </p>
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
          Back to Products
        </button>
      </div>
    );
  }

  const handleImageError = () => setImageError(true);

  // Clean image URL
  const displayImage =
    imageError || !product.images[0]
      ? "https://picsum.photos/800/800?random=" + product.id
      : product.images[0].replace(/["[\]]/g, "");

  return (
    <div className="max-w-6xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to List
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Image Section */}
        <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 border shadow-sm">
          <img
            src={displayImage}
            alt={product.title}
            onError={handleImageError}
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Info Section */}
        <div className="flex flex-col justify-center">
          <span className="inline-block w-fit px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium capitalize mb-4">
            {product.category.name}
          </span>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {product.title}
          </h1>

          <p className="text-2xl font-bold text-primary mb-6">
            ${product.price.toFixed(2)}
          </p>

          <div className="prose prose-slate text-muted-foreground mb-8 max-w-none">
            <p>{product.description}</p>
          </div>

          <div className="flex items-center gap-4 border-t pt-8">
            <button
              onClick={() => addToCart(product)}
              className="flex-1 h-12 inline-flex items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </button>
            <button
              disabled
              className="h-12 w-12 inline-flex items-center justify-center rounded-md border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-heart">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </button>
          </div>

          <p className="mt-4 text-xs text-muted-foreground text-center">
            Free shipping on all orders over $50. Secure checkout.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
