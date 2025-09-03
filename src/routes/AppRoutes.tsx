// src/routes/AppRoutes.tsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import AppLayout from "../components/Layout/AppLayout";
import Home from "../pages/Home/Home.tsx";
import About from "../pages/About/About.tsx";
import Comparison from "@/pages/Comparison/Comparison.tsx";
import ProductDetailsPage from "@/pages/Product/WiseBuyProductPage.tsx";

const AppRoutes: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout wraps all routes */}
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="product" element={<ProductDetailsPage />} />
          <Route path="comparison" element={<Comparison />} />
          <Route path="about" element={<About />} />
          {/* Add more routes as you build */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
