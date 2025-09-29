import React, { use } from 'react'
import playerImg from '../../assets/download.jpg'
import nameIcon from '../../assets/user-1.png'
import flagIcon from '../../assets/flag.png'

export default function PlayerCard({playersPromise}) {
    const playerData= use(playersPromise)
    // console.log(playerData);
  return (
    <div className='max-w-[1240px] mx-auto grid grid-cols-3 gap-2 shadow-2xl'>
        {
            playerData.map(player=><div className='w-[380px] h-full p-6 border-2 border-gray-300 rounded-2xl'>
            <div>
                <img className='w-full rounded-2xl' src={player.img} alt="" />
            </div>
            <div className='flex gap-2 items-center mt-5'>
                <img src={nameIcon} alt="" />
                <h1 className='text-[#131313] font-bold'>{player.name}</h1>
            </div>
            <div className='flex justify-between items-center mt-5'>
                <div className='flex gap-2 font-bold'>
                    <img src={flagIcon} alt="" />
                    <h1>{player.country}</h1>
                </div>
                <h1>{player.role}</h1>
            </div>
            <div className='mt-5 mb-5'>
                <hr />
            </div>
            <div className='flex justify-between'>
                <p>
                    Rating
                </p>
                <p>
                    {player.rating}
                </p>
            </div>
            <div className='flex justify-between items-center mt-4'>
                <p className='font-bold'>
                    {player.battingStyle}
                </p>
                <p>
                    {player.bowlingStyle}
                </p>
            </div>
            <div className='flex justify-between items-center mt-4'>
                <p>
                    Price: $<span>{player.price}M</span>
                </p>
                <button className='btn px-3 text-[#131313]'>Choose Player</button>
            </div>
        </div>)
        }
        {/* <div className='w-[424px] h-[528px] p-6 border-2 border-gray-300 rounded-2xl'>
            <div>
                <img className='w-full rounded-2xl' src={playerImg} alt="" />
            </div>
            <div className='flex gap-2 items-center mt-5'>
                <img src={nameIcon} alt="" />
                <h1 className='text-[#131313] font-bold'>Virat Kohli</h1>
            </div>
            <div className='flex justify-between items-center mt-5'>
                <div className='flex gap-2 font-bold'>
                    <img src={flagIcon} alt="" />
                    <h1>India</h1>
                </div>
                <h1>All-Rounder</h1>
            </div>
            <div className='mt-5 mb-5'>
                <hr />
            </div>
            <div className='flex justify-between'>
                <p>
                    Rating
                </p>
                <p>
                    5
                </p>
            </div>
            <div className='flex justify-between items-center mt-4'>
                <p className='font-bold'>
                    Left-Hand-Bat
                </p>
                <p>
                    Left-Hand-Bat
                </p>
            </div>
            <div className='flex justify-between items-center mt-4'>
                <p>
                    Price: $1500000
                </p>
                <button className='btn px-3 text-[#131313]'>Choose Player</button>
            </div>
        </div> */}
    </div>
  )
}
