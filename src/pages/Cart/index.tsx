import React from "react";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { Link } from "react-router";

const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } =
    useCart();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="h-24 w-24 bg-secondary rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="h-12 w-12 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight mb-2">
          Your cart is empty
        </h2>
        <p className="text-muted-foreground mb-8">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium shadow hover:bg-primary/90 transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-8">
          <div className="border rounded-lg bg-white shadow-sm overflow-hidden">
            <ul className="divide-y">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="p-6 flex flex-col sm:flex-row items-center gap-6">
                  <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border bg-gray-100">
                    <img
                      src={
                        item.images[0]
                          ? item.images[0].replace(/["[\]]/g, "")
                          : `https://picsum.photos/200?random=${item.id}`
                      }
                      alt={item.title}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="flex-1 flex flex-col sm:flex-row sm:justify-between w-full">
                    <div className="flex flex-col gap-1 mb-4 sm:mb-0">
                      <h3 className="font-medium text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground capitalize">
                        {item.category.name}
                      </p>
                      <p className="font-bold text-primary mt-1">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="flex items-center border rounded-md shadow-sm">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-2 hover:bg-gray-100 text-gray-600 transition-colors"
                          disabled={item.quantity <= 1}>
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-2 hover:bg-gray-100 text-gray-600 transition-colors">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                        aria-label="Remove item">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="p-4 bg-gray-50 border-t flex justify-end">
              <button
                onClick={clearCart}
                className="text-sm text-muted-foreground hover:text-destructive transition-colors">
                Clear Cart
              </button>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="border rounded-lg bg-white shadow-sm p-6 sticky top-24">
            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping estimate</span>
                <span className="font-medium">$0.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax estimate</span>
                <span className="font-medium">
                  ${(totalPrice * 0.08).toFixed(2)}
                </span>
              </div>

              <div className="border-t pt-4 flex justify-between items-center">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-lg text-primary">
                  ${(totalPrice * 1.08).toFixed(2)}
                </span>
              </div>
            </div>

            <button className="w-full mt-6 h-12 bg-primary text-primary-foreground rounded-md font-medium shadow hover:bg-primary/90 transition-colors flex items-center justify-center">
              Checkout
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>

            <p className="mt-4 text-xs text-center text-muted-foreground">
              Taxes and shipping calculated at checkout.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
