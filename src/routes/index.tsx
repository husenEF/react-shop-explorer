import { HashRouter, Route, Routes } from "react-router";
import ProductList from "../pages/Products/product-lists";
import Layout from "../components/layouts/MainLayout";
import ProductDetail from "@/pages/Products/product-details";
import Cart from "@/pages/Cart";

const MainRoutes = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<ProductList />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="cart" element={<Cart />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default MainRoutes;
