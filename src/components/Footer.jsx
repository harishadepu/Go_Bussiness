import React from 'react'

const Footer = () => {
  return (
    <div className='flex flex-col items-center justify-between gap-2 md:flex-row bg-white py-4 px-2'>
        <h1 className='text-blue-500 text-xl font-bold'>Go Business</h1>
        <div className='flex text-sm items-center gap-3 text-gray-500'>
            <a href="">About</a>
            <a href="">Contact</a>
            <a href="">Privacy</a>
            <a href="">Terms</a>
        </div>
        <p className='text-gray-500 text-sm'>@ 2024 Go Business, Inc</p>
    </div>
  )
}

export default Footer