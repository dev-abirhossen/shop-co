"use client"
import React, { useState } from 'react'
import Container from '@/src/common/Container'
import Link from 'next/link'
import { homeData } from '@/src/dummyData/homeData'
import { usePathname } from 'next/navigation'
import { CiSearch } from "react-icons/ci";
import { RiShoppingBag3Line } from "react-icons/ri";

const Navbar = () => {
  const pathName = usePathname()
  return (
    <nav>
      <div className='bg-black text-center'>
        <h5 className='text-white text-[12px] font-medium font-inter traking-[2%] py-2.75'>Earn 10% back in Rewards with credit card</h5>
      </div>
      <Container>
        <div className='flex justify-between items-center'>
          <div className='py-3 flex gap-33.75 items-center'>
            <div className='max-w-13.5'>
              <h3 className='font-bold font-inter text-sm text-gray1 leading-3.25 tracking-[-7%]'>Things You <span className='text-black'>Dont</span> Need</h3>
            </div>
            <div className='flex gap-8'>
              {homeData.map((item, index) => (
                <Link key={index} href={item.url} className={`font-bold font-inter text-sm uppercase leading-4.5 tracking-[3%] ${pathName === item.url ? "text-black" : "text-black/40"}`}>{item.label}</Link>

              ))}
            </div>
          </div>
          <div className='flex items-center gap-8'>
            <div className='flex items-center gap-6'>
              <CiSearch className='text-black' />
            <div className='flex items-center gap-2 font-bold '>
              <span className='font-inter text-sm leading-4.5'>$69</span>
              <RiShoppingBag3Line />
            </div>
            </div>
            <Link className='font-inter font-extrabold text-sm text-black leading-4.5 tracking-[4%] uppercase' href={"login"}>Login</Link>
          </div>
        </div>
      </Container>
    </nav>
  )
}

export default Navbar