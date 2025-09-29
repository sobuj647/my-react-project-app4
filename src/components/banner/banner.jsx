import React from 'react'
import bannerImg from '../../assets/banner-main.png'
import bannerImgBg from '../../assets/bg-shadow.png'

export default function Banner() {
  return (
    <div className='banner text-center mt-[24px] max-w-[1240px] mx-auto bg-[#131313] py-16 rounded-2xl'
    style={{backgroundImage:`url(${bannerImgBg})`,backgroundSize:'cover',backgroundPosition:'center'}}>
        <div>
            <img className='mx-auto' src={bannerImg} alt="" />
        </div>
        <div className='text-white'>
            <h1 className='mt-6 text-[40px] font-bold'>
                Assemble Your Ultimate Dream 11 Cricket Team
            </h1>
            <p className='mt-6 text-[#ffffffb3] text-[24px] font-semibold'>
                Beyond Boundaries Beyond Limits
            </p>
            <button className='mt-7 bg-[#e7fe29] p-2 rounded-2xl text-[#131313] shadow-2xs btn border-none'>Claim Free Credit</button>
        </div>
    </div>
  )
}
