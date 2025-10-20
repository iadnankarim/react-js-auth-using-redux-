// import React, { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const token = localStorage.getItem("token");
  // const [token, setToken] = useState(localStorage.getItem("token"));

  return token ? <Outlet /> : <Navigate to="login" />;
};

export default ProtectedRoute;
