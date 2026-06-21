import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const[error, setError] = useState(false)
    const[email, setEmail] = useState("")
    const[password, setPassword] = useState("")
    const [errMessage, setErrMessage] = useState("")

    const navigate = useNavigate()

    const ownerEmail = import.meta.env.VITE_EMAIL;
    const ownerPass = import.meta.env.VITE_PASSWORD;

    const onSubmit = async() => {
        try {
            if (!email || !password) {
            setError(true);
            setErrMessage("Email and password are required");
            return;
        }
        if (email !== ownerEmail || password !== ownerPass) {
            setError(true);
            setErrMessage("Invalid email or password");
            return;
        }
        setError(false);
        setErrMessage("");
        const payload = {email,password}
        const {data} = await axios.post('https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin',payload)
        sessionStorage.setItem('token',data.data.token)
        navigate("/")
        } catch (err) {
            console.log(err.message)
        }
        
        };

  return (
    <div className='flex items-center justify-center min-h-screen bg-gray-200'>
        <div className='bg-white rounded-lg py-6 px-6'>
        <h1 className='text-blue-500 font-bold text-2xl'>Go Business</h1>
        <p className='text-gray-500 text-sm mt-2'>Sign in to open your referral dashboard.</p>
        <div className='flex flex-col gap-2 w-full'>
            <label className='text-sm font-semibold mt-3' htmlFor="email">Email</label>
            <input value={email} onChange={(e)=>setEmail(e.target.value)} className='border border-gray-300 text-sm py-1 px-2 rounded-md outline-none text-gray-500' type="email" placeholder='you@example.com' id='email' />
            <label className='text-sm font-semibold' htmlFor="password">Password</label>
            <input value={password} onChange={(e)=>setPassword(e.target.value)} className='border border-gray-300 text-sm py-1 px-2 rounded-md outline-none text-gray-500' type="password" id='password' />
            <button onClick={onSubmit} className='bg-blue-500 text-white font-semibold p-1 rounded-lg text-sm mt-1'>Sign in</button>
            {error && <p className='text-red-500 text-sm'>{errMessage}</p>}
        </div>
    </div>
    </div>
    
  )
}

export default Login