// ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const userData = JSON.parse(localStorage.getItem("todoapp") || "null");

  if (!userData?.user) {
    // not logged in, redirect to login
    return <Navigate to="/" replace />;
  }

  // logged in, render the page
  return children;
};

export default ProtectedRoute;
