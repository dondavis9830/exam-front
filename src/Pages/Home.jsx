import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className='flex justify-center items-center min-h-screen flex-col gap-5'>
      <h1 className='text-8xl font-bold text-blue-700'>Freelancer Project Tracker</h1>
      <Link to={'/add'} className='text-red-600 font-bold text-2xl'>Add your project</Link>
    </div>
  )
}
