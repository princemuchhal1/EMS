import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    const [email, setEmail] = useState('')

    const [password, setPassword] = useState('')

    const submitHandler=(e)=>{
        e.preventDefault();

        handleLogin(email , password);
        
        setEmail('');
        setPassword('');

    }

  return (
    <div className='flex h-screen w-screen items-center justify-center'>
        <div className='border-2 border-emerald-600 p-20 rounded-xl'>
            <form onSubmit={(e)=>{
                submitHandler(e)
            }}
            className='flex flex-col items-center justify-center'>
                <input required 
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value)
                }}
                className='  outline-none bg-transparent border-2 border-emerald-600 rounded-full text-xl py-3 px-5 placeholder:text-gray-400' type='email' placeholder='Enter your email'/>

                <input required 
                value={password}
                onChange={(e)=>{
                    setPassword(e.target.value)
                }}
                className='  outline-none bg-transparent border-2 border-emerald-600 rounded-full text-xl py-3 px-5 mt-3 placeholder:text-gray-400'
                type='password' placeholder='Enter Password'/>

                <button type='submit' className='mt-5 text-white  outline-none border-none bg-emerald-600 rounded-full text-xl py-3 px-5 placeholder:text-white'
                >Log In</button>
            </form>
        </div>
    </div>
  )
}

export default Login