'use client'
import Container from '@/src/common/Container'
import React from 'react'
import Paragraph from '../utils/Paragraph'
import PrimaryBtn from '../utils/PrimaryBtn'
import { footerContactData, pagesData } from '@/src/dummyData/footerData'
import Link from 'next/link'
import Year from '../helpers/Year'

const Footer = () => {
  const footerHeadclass = `font-sen font-bold text-white text-xl leading-[150%]`
  return (
    <footer className='bg-black pt-20 pb-10 '>
      <Container>
        <div className='grid grid-cols-2 gap-14.5 pb-12'>
          <div>
            <h3 className='font-bold font-sen text-2xl text-white leading-[150%]'>Get up to N5,000 off* your first order when you sign up for emails</h3>
            <Paragraph className={"mt-3 font-semibold font-nonito text-gray2 text-xl leading-7.5 tracking-[1%]"} text={"Proin ultices scelerisque pretium maecenas purus"}/>
          </div>
          <div>
            <label className='font-nonito font-semibold text-gray2 text-xl leading-7.5 tracking-[1%]'>Sign up Now!</label>
           <div className='flex gap-2 mt-1'>
             <input className='text-gray2 px-4 py-2.25 bg-white w-83.75 outline-0 text-base font-nonito font-normal leading-7.5 tracking-[-1%]' placeholder='enter your email address '/>
             <PrimaryBtn  text="Sign Up"/>
           </div>
          </div>
        </div>
        <div className='pt-12 border-t border-t-gray2 grid grid-cols-[374px_auto_353px] pb-11.5'>
          <div>
            <h4 className='font-sen font-bold text-2xl text-white leading-[150%]'>Online Store</h4>
          <div className='flex gap-4 mt-6 '>
            {[0,1,2,3].map((item,index)=>(
              <div key={index} className='size-8 bg-white'/>
            ))}
          </div>
          <div className='grid grid-cols-2 mt-6'>
            <span className='font-nonito font-normal text-xl text-gray2 leading-7.5'>Terms of Use</span>
            <span className='font-nonito font-normal text-xl text-gray2 leading-7.5'>Privacy Notice</span>
          </div>
          </div>
          <div>
            <h4 className={footerHeadclass}>Pages</h4>
            <ul className='flex flex-col gap-2 mt-3'>
              {pagesData.map((item,index)=>(
                <Link className='font-sen font-normal text-white/64 text-xl leading-[150%]' key={index} href={item.url}>{item.label}</Link>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={footerHeadclass}>Contact Us</h4>
            <ul className='mt-3 flex flex-col gap-2'>
              {footerContactData.map((item,index)=>(
                <li className='font-sen font-normal text-white/64 text-xl leading-[150%]' key={index}>{item.label}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className='text-center pt-6 border-t border-t-gray2'>
          <span className='font-nonito font-semibold text-xl text-gray2 leading-7.5'> <Year/> Adkoy Designs. All rights reserved.</span>
        </div>
      </Container>
    </footer>
  )
}

export default Footer