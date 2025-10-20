import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();

  const handlerSubmit = () => {
    const payload = {
      email: email,
      password: password,
    };
    console.log("line 12", payload);

    axios
      .post("https://api.escuelajs.co/api/v1/auth/login", payload)
      .then((res) => {
        navigate("/profile");
        localStorage.setItem("token", JSON.stringify(res.data.access_token));
        // localStorage.setItem("token", res.data.access_token);

        alert("login success");
        console.log("login success", res);
      })
      .catch((error) => {
        alert("login failed");
        console.log("error", error);
      });
  };

  return (
    <div className="bg-sky-200 space-y-4 p-5 rounded-md shadow-md m-40 w-40px">
      <p>Login</p>

      <div>
        <p>Email</p>
        <input
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          className="border rounded-md  shadow-md"
        />
      </div>

      <div>
        <p>password</p>
        <input
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          className="border rounded-md  shadow-md"
        />
      </div>

      <button className="bg-blue-300 p-3" onClick={handlerSubmit}>
        Login
      </button>
    </div>
  );
};

export default Login;
