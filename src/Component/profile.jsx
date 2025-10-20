import axios from "axios";
import React, { useEffect, useState } from "react";

const Profile = () => {
  const [user, setUser] = useState();
  const getProfile = () => {
    const token = JSON.parse(localStorage.getItem("token")); // direct string)

    axios
      .get("https://api.escuelajs.co/api/v1/auth/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setUser(res.data);
        console.log("Profile Data:", res.data);
        alert("Profile fetched successfully!");
      })
      .catch((error) => {
        console.error("Profile Error:", error);
        alert("Failed to fetch profile!");
      });
  };

  useEffect(() => {
    getProfile();
  }, []);

  // const logoutbutton = () => {
  //   setUser();
  //   localStorage.removeItem("token");
  //   alert("hi");
  // };

  return (
    <div>
      <p>Login profile</p>
      {/* <button className="bg-blue-200 p-3 rounded" onClick={getProfile}>
        profile
      </button> */}
      {/* <button className="bg-blue-200 p-3 rounded" onClick={logoutbutton}>
        logout
      </button> */}

      {/* <div>
        <p>name:{user.name}</p>
        <p>email:{user.emal}</p>
        <p>role:{user.role}</p>
      </div> */}
      <div>
        {user ? (
          <>
            <p>name: {user.name}</p>
            <p>email: {user.email}</p>
            <p>role: {user.role}</p>
          </>
        ) : (
          <p>No profile loaded yet</p>
        )}
      </div>
    </div>
  );
};

export default Profile;
