import React from 'react'
import styles from '../style'
import { discount, robot } from '../assets'
import GetStarted from './GetStarted'


const Hero = () => {
  return (
    <section className={`flex  md:flex-row flex-col gap-11  ${styles.paddingY} `}>
      <div className={`flex-1 flex ${styles.flexStart} flex-col xl:px-0 sm:px-16 px-6 `}>
        <div className=' flex flex-row items-center py-[6px] px-4 rounded-[10px] mb-2 bg-[#1a1921] text-gray-500'>
          <img src={discount} alt="discount" className='w-[32px] h-[32px] ' />
          <p className={`${styles.paragraph} ml-2 `}>

            <span className='text-white'>20% </span>
            Discount For {" "}
            <span className='text-white'>1 Month</span>
            Account
          </p>

        </div>
        <div className=' flex flex-row justify-between items-center w-full text-white text-[52px] font-poppins'>
          <h1 className=' flex-1 font-semibold text-[52px]'>The Next
            <br className='sm:block hidden' /> {" "}
            <span className='text-gradient bg-clip-text '>Generation</span>{" "} <br />
            Payment Method.
          </h1>
          <div className='flex justify-center items-center  md:mr-4 mr-0 md:block hidden '>
            <GetStarted />
          </div>
        </div>
        <p className={`${styles.paragraph} max-w-[470px] mt-5 text-gray-400`}>Our team of experts uses a methodology to identify the credit cards most likely to fit your needs.
          We examine annual percentage rates, annual fees.</p>

      </div>

      <div className={` flex flex-1 relative ${styles.flexCenter} md:my-0 my-10`} >
        <img src={robot} alt="billing" className='w-[90%] h-[90%] relative z-10' />
        <div className='absolute z-[0] w-[40%] h-[35%] top-0 pink__gradient' />
        <div className='absolute z-[1] w-[80%] h-[80%] white__gradient rounded-full bottom-40' />
        <div className='absolute z-[0] w-[50%] h-[50%] right-20 bottom-20  blue__gradient' />
        <div />
      </div>
      <div className={`block md:hidden ${styles.flexCenter}`} >
          <GetStarted/>
      </div>

    </section>
  )
}

export default Hero
