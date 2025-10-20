import React from "react";
import Login from "./Component/Login";
import Profile from "./Component/profile";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Component/Header";
import ProtectedRoute from "./Component/ProtectedRoute/ProtectedRoute";

const App = () => {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route path="/login" element={<Login />} />
        </Routes>
      </Router>
      App
      {/* <Login />
      <Profile /> */}
    </>
  );
};

export default App;
