import { useState } from "react";
import "../style/form.scss";
import axios from "axios";
import { Link } from "react-router";
export const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    axios
      .post(
        "http://localhost:3000/api/auth/login",
        {
          username,
          password,
        },
        { withCredentials: true },
      )
      .then((res) => {
        console.log(res.data);
      });
  }

  return (
    <>
      <main>
        <div className="contaner">
          <h1>saze.socal</h1>
          <form onSubmit={handleSubmit}>
            <input
              onInput={(e) => {
                setUsername(e.target.value);
              }}
              className="inputo"
              type="text"
              placeholder="enter username or email"
            />
            <input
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
