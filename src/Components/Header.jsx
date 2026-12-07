import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <div className='flex justify-between px-10 py-5'>
      <div>
        <h1>Freelancer Project Tracker</h1>
      </div>
      <div className='flex justify-center items-center gap-5'>
        <Link to={'/'}>Home</Link>
        <Link to={'/add'}>AddProject</Link>
        <Link to={'/register'}>register</Link>
        <Link to={'/login'}>login</Link>
      </div>
    </div>
  )
}
