import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  // const [token, setToken] = useState(localStorage.getItem("token"));
  const token = localStorage.getItem("token");

  const logoutbutton = () => {
    // setToken();
    navigate("/login");
    localStorage.removeItem("token");
    alert("hi");
  };
  return (
    <>
      <div
        className="bg-blue-200 p-3 flex justify-center  items-center gap-10"
        text-white
      >
        <Link to="/">Home</Link>
        {/* <Link to={"/login"}>login</Link> */}
        <Link to={"/profile"}>profile</Link>
        {token ? (
          <button onClick={logoutbutton} className="cursor-pointer">
            Logout
          </button>
        ) : (
          <Link to={"/login"}>Login</Link>
        )}
      </div>
    </>
  );
};

export default Header;
