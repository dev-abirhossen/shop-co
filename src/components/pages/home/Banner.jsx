import Container from '@/src/common/Container'
import React from 'react'
import Paragraph from '../../utils/Paragraph'
import Heading from '../../utils/Heading'
import PrimaryBtn from '../../utils/PrimaryBtn'
import Link from 'next/link'

const Banner = () => {
  return (
    <section className='bg-gray1 pt-30 pb-52'>
        <Container>
            <div className='max-w-172.5'>
                <Paragraph className={'font-inter font-extrabold text-gray3 text-[15px] leading-4.5'} text={"MAKING DIFFERENT IDEAS"}/>
                <Heading className={"max-w-140 mt-4 font-sen font-bold text-black text-[64px] leading-16 "} variant='h1' text={"We Sell Things You Don't Need"}/>
                <Paragraph className={"mt-6 font-semibold font-nonito text-lg text-gray2 leading-6"} text={"Proin ultices scelerisque pretium maecenas purus accumsan nulla elementum porta nulla orttitor sodales arcu quamat semorci"}/>
                <div className='mt-8 flex gap-2'>
                    <Link href={"/shop"}><PrimaryBtn className={"text-btncolor2 border border-btncolor bg-transparent hover:bg-btncolor transition-all duration-300 hover:text-white "} text={"Shop Now"}/></Link>
                    <Link href={'#'}><PrimaryBtn className={"text-btncolor2 border border-btncolor bg-transparent hover:bg-btncolor transition-all duration-300 hover:text-white "} text={"Explore"}/></Link>
                </div>
            </div>
        </Container>
    </section>
  )
}

export default Banner