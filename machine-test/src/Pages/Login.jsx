import React from 'react'
import './Login.css'
import { useNavigate } from 'react-router-dom'


const Login = () => {
  const navigate = useNavigate();

  function onSubmit(e){
    e.preventDefault();
    navigate('/list');
  }
 

  return (
    <div  className="login">
      <div className='box'>
         <h2>Login Page</h2>

      <form onSubmit={onSubmit}>
        <input type="email" placeholder='Enter your Email...' required className='email'/>
        <input type="password" placeholder='Enter your password...' required className='pswrd'/>

        <button type='submit' >Sign Up</button>
      </form>
      </div>
    </div>
  )
}

export default Login