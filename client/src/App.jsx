import React, { useState, useEffect } from "react";
import { login, getProfile, logout } from "./api";
import Register from "./Register";

function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch profile if already logged in (session persistence)
  const fetchProfile = async () => {
    try {
      const res = await getProfile();
      setUser(res.data);
      setError("");
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleLogin = async () => {
    try {
      setError("");
      await login(email, password);
      await fetchProfile();
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      setEmail("");
      setPassword("");
    } catch (err) {
      console.error("Logout failed");
    }
  };

  if (loading) return <div>Loading...</div>;

  // Show register form
if (showRegister)
  return <Register onCancel={() => setShowRegister(false)} />;


  // Login/Profile view
  return (
    <div style={{ maxWidth: "400px", margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h1>Welcome {user ? user.username : "Guest"}</h1>

      {!user ? (
        <div>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ display: "block", margin: "1rem 0", width: "100%" }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ display: "block", margin: "1rem 0", width: "100%" }}
          />
          <button onClick={handleLogin} style={{ padding: "0.5rem 1rem" }}>
            Login
          </button>
          <p style={{ marginTop: "1rem" }}>
            Don't have an account?{" "}
            <span
              style={{ color: "blue", cursor: "pointer" }}
              onClick={() => setShowRegister(true)}
            >
              Register
            </span>
          </p>
          {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
      ) : (
        <div>
          <p>Email: {user.email}</p>
          <p>Username: {user.username}</p>
          <button onClick={handleLogout} style={{ padding: "0.5rem 1rem" }}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
