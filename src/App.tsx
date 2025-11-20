import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./App.css";
import MainRoutes from "./routes";
import CartProvider from "./context/CartContext";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <MainRoutes />;
      </CartProvider>
    </QueryClientProvider>
  );
}

export default App;
