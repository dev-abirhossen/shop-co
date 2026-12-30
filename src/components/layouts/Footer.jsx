
import Container from '@/src/common/Container'
import React from 'react'
import Paragraph from '../utils/Paragraph'
import PrimaryBtn from '../utils/PrimaryBtn'

const Footer = () => {
  return (
    <footer className='bg-black pt-20 pb-10 '>
      <Container>
        <div className='grid grid-cols-2 gap-14.5'>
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
      </Container>
    </footer>
  )
}

export default Footer