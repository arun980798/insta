import React from 'react'
import { useState } from 'react'
import "../style/form.scss"
import {Link} from "react-router"
import { useAuth } from '../hooks/useauth'

const login = () => {

   const { user, loading, handleLogin } = useAuth()

    const [ username, setUsername ] = useState("")
    const [ password, setPassword ] = useState("")


  const handelsubmit = (e) => {
    e.preventDefault();
  }
  return (
   <>
   <main>
    <div className="formcontaner">
      <h1>login</h1>
      <form onSubmit={handelsubmit} >
        <input type="text" name='username'  placeholder='enter username' />
        <input type="password" name='password'  placeholder='enter password'/>
        <button type='submit'>Login</button>
      </form>
      <p>dont have account ? <Link className='createaccount ' to={"/rigister"}>create account </Link> </p>
    </div>
   </main>
   </>
  )
}

export default login