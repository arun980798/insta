import React from "react";
import "../style/form.scss"
import {Link} from "react-router"
import login from './Login';

const Rigster = () => {
  const handelsubmit = (e) => {
    e.preventDefault();
  }
  return (
    <>
      <main>
        <div className="formcontaner">
          <h1>Rigster</h1>
          <form onSubmit={handelsubmit}>
            <input type="text" name="username" placeholder="enter username" />
             <input type="email" name="email" placeholder="enter email" />
            <input
              type="password"
              name="password"
              placeholder="enter password"
            />
            <button type="submit">Login</button>
          </form>
          <p>
           already have a account
            <Link className="createaccount " to={"/login"}>
             login
            </Link>{" "}
          </p>
        </div>
      </main>
    </>
  );
};

export default Rigster;
