import React from 'react';
import { useSelector } from 'react-redux';
const Profile = () => {
  const user = useSelector((state)=>state.user.authUser);
  if (!user) {
    return <div className="text-center mt-5">No user logged in.</div>;
  }
  return (
    <div className="container mt-5 d-flex justify-content-center align-items-center flex-column">
      <div className="card p-4 shadow" style={{ width: "100%", maxWidth: "400px" }}>
        <img
        src={user.profilePhoto}
          alt="Profile"
          className="rounded-circle mb-3"
          style={{ width: "100px", height: "100px", objectFit: "cover", alignSelf: "center" }}
        />
         <h4 className="text-center">{user.fullName}</h4>
        <p className="text-center text-muted">@{user.username}</p>
      </div>

    </div>
  );
};

export default Profile;
