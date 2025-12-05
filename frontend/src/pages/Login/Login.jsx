import React from "react";
// import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import "./Login.css";

export default function page() {
  // const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(null);

  // useEffect(() => {
  //   !token && router.push("/login");
  // }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      const token = data.token;
      setToken(token);
      // token && router.push("/home");
    } catch (err) {
      console.log("Login failed:", err);
    }
  };

  return (
    <div className="login-page">
      <div className="form-container">
        <h2>Login</h2>
        <form className="" onSubmit={handleLogin}>
          <div>
            <label className="" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className=""
            />
          </div>
          <div>
            <label className="" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className=""
            />
          </div>
          <button
            type="submit"
            className=""
          >
            Login
          </button>
        </form>
        {/* <p className="mt-4 text-center text-gray-600">
          Don't have an account?{" "}
          <a href="#" className="text-blue-500 hover:underline">
            Sign up
          </a>
        </p> */}
      </div>
    </div>
  );
}
