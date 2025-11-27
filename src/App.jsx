import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Layout from "./components/Layout";
{/* <Route path="/login" element={<Login />} /> */}

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="user/:id" element={<ProductDetail />} />
 
      </Route>
    </Routes>
  );
};

export default App;
