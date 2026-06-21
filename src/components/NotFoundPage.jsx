import React from 'react'
import { Link } from 'react-router-dom'

const NotFoundPage = () => {
  return (
    <div className='flex items-center justify-center min-h-screen'>
        <div className='flex items-center flex-col justify-center gap-3'>
            <h1 className='font-bold text-4xl'>404</h1>
            <h3 className='text-gray-500 text-2xl'>Page not found</h3>
            <Link className='text-blue-500 font-semibold text-2xl' to={'/'}>Back to dashboard</Link>
        </div>
    </div>
  )
}

export default NotFoundPage