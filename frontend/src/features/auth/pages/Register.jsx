import { useState } from "react";
import "../style/form.scss";
import { Link } from "react-router";
import axios from "axios";

export const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    axios
      .post(
        "http://localhost:3000/api/auth/rigister",
        {
          username,
          email,
          password,
        },
        {
          withCredentials: true,
        },
      )
      .then((res) => {
        console.log(res.data);
        setUsername("")
        setEmail("")
        setPassword("");
      });
  }

  return (
    <>
      <main>
        <div className="contaner">
          <h1>register</h1>
          <form onSubmit={handleSubmit}>
            <input
              onInput={(e) => {
                setUsername(e.target.value);
              }}
              type="text"
              className="inputo"
              placeholder="enter username "
            />
            <input
              type="text"
              onInput={(e) => {
                setEmail(e.target.value);
              }}
              className="inputo"
              placeholder="enter email"
            />
            <input
              type="password"
              onInput={(e) => {
                setPassword(e.target.value);
              }}
              className="inputo"
              placeholder="enter password"
            />
            <button className="buttonsub" type="submit">
              Register
            </button>
          </form>
          <p>
            Already have an account? <a href="/login">Login</a>
          </p>
        </div>
      </main>
    </>
  );
};
