import { useState } from "react";
import "../style/form.scss";
import { Link } from "react-router";
import {useAuth} from "../hooks/userauth"
import { useNavigate } from 'react-router'


export const Register = () => {

const{handleRegister,loading}=useAuth()

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    await handleRegister(username,password,email)
    .then((res)=> {
      console.log(res)
    }
)
  navigate('/') 

  }


    if (loading) {
        return (<main><h1>Loading....</h1></main>)
    }
  return (
    <>
      <main>
        <div className="contaner">
          <h1>register</h1>
          <form onSubmit={handleSubmit}>
            <input
            required
              onInput={(e) => {
                setUsername(e.target.value);
              }}
              type="text"
              className="inputo"
              placeholder="enter username "
            />
            <input
            required
              type="text"
              onInput={(e) => {
                setEmail(e.target.value);
              }}
              className="inputo"
              placeholder="enter email"
            />
            <input
            required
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
           Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </main>
    </>
  );
};
