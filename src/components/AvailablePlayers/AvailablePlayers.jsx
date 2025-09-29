import React from 'react'
import PlayerCard from '../PlayerCard/PlayerCard'

export default function AvailablePlayers({setToggle}) {

  // const handleClick=()=>{
  //   <PlayerCard></PlayerCard>
  // }
  
  return (
    <div className='flex justify-between max-w-[1240px] mx-auto my-[50px]'>
        <h1>
            Available Players
        </h1>
        <div>
            <button onClick={()=>setToggle(true)} className="btn py-2 px-4 rounded-tl-lg rounded-bl-lg cursor-pointer rounded-tr-none rounded-br-none">Available</button>
            {/* <button className='border-2 border-gray-200 py-2 px-4 rounded-tr-lg rounded-br-lg cursor-pointer'>Selected (0)</button> */}
            <button onClick={()=>setToggle(false)} className="btn py-2 px-4 rounded-tr-lg rounded-br-lg cursor-pointer rounded-tl-none rounded-bl-none">Selected (0)</button>
        </div>
    </div>
  )
}
