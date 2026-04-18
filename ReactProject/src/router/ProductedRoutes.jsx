import React from "react";
import { Navigate } from "react-router-dom";

const ProductedRoutes = ({ children }) => {
  const token = localStorage.getItem("YourToken");

  return <>{token ? children : <Navigate to="/" />}</>;
};

export default ProductedRoutes;
