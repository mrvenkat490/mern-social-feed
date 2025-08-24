// src/components/Profile.jsx
import React, { useEffect, useState } from "react";
import { getProfile, logout } from "../api";

export default function Profile({ user, onLogout }) {
  const [profile, setProfile] = useState(user);

  useEffect(() => {
    if (!profile) {
      getProfile()
        .then((res) => setProfile(res.data))
        .catch(() => onLogout()); // not logged in
    }
  }, [profile, onLogout]);

  const handleLogout = async () => {
    try {
      await logout();
      onLogout();
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  if (!profile) return <p>Loading profile...</p>;

  return (
    <div>
      <h2>Welcome, {profile.username}</h2>
      <p>Email: {profile.email}</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
