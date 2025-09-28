import React from 'react'
import navImg from "../../assets/logo.png"

export default function Navbar() {
  return (
    <div className='flex justify-between items-center max-w-[1240px] mx-auto border-2 border-red-600 px-2 mt-[50px]'>
        <div>
            <img src={navImg} alt="" />
        </div>
        <div className='flex justify-between items-center gap-3 text-[#131313b3]'>
            <h1>Home</h1>
            <h1>Fixture</h1>
            <h1>Teams</h1>
            <h1>Schedules</h1>
            <button className='border-1 border-gray-200 rounded-[5px] px-3 text-[#131313]'>0 Coin </button>
        </div>
    </div>
  )
}
