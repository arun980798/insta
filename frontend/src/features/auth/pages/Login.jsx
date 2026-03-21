import { useState } from "react";
import "../style/form.scss";
import axios from "axios";
import { Link } from "react-router";
import { useAuth } from "../hooks/userauth";
import { useNavigate } from "react-router";

export const Login = () => {
  const { user, loading, userlogin } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    await userlogin(username, password);
  }

  if (loading) {
    return (
      <main>
        <h1>Loading.....</h1>
      </main>
    );
  }
  return (
    <>
      <main>
        <div className="contaner">
          <h1>saze.socal</h1>
          <form onSubmit={handleSubmit}>
            <input
            required
              onInput={(e) => {
                setUsername(e.target.value);
              }}
              className="inputo"
              type="text"
              placeholder="enter username or email"
            />
            <input
            required
              onInput={(e) => {
                setPassword(e.target.value);
              }}
              className="inputo"
              type="password"
              placeholder="enter password"
            />
            <button className="buttonsub" type="submit">
              Login
            </button>
          </form>
          <p>
            Don't have an account? <Link to="/register">Register</Link>
          </p>
        </div>
      </main>
    </>
  );
};
