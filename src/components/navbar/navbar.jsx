import React from 'react'
import navImg from "../../assets/logo.png"
import dollarIcon from "../../assets/dollar-1.png"

export default function Navbar() {
  return (
    <div className='flex justify-between items-center max-w-[1240px] mx-auto border-2 border-red-600 px-2 mt-[50px]'>
        <div>
            <img src={navImg} alt="" />
        </div>
        <div className='flex justify-between items-center gap-3 text-[#131313b3]'>
            <h1 className='cursor-pointer'>Home</h1>
            <h1 className='cursor-pointer'>Fixture</h1>
            <h1 className='cursor-pointer'>Teams</h1>
            <h1 className='cursor-pointer'>Schedules</h1>
            <div className='flex border-1 border-gray-200 rounded-[5px]'>
                <button className=' px-3 text-[#131313]'>600000000 Coin </button>
                <img src={dollarIcon} alt="" />
            </div>
        </div>
    </div>
  )
}
