import React from 'react'
import styles from '../style'
import { arrowUp } from '../assets'

const GetStarted = () => {
  return (
    <div className={`${styles.flexCenter} w-[140px] h-[140px] rounded-full bg-blue-gradient p-[2px] cursor-pointer  `}>
      <div className={`${styles.flexCenter} flex-col bg-[#00040f] w-full h-full rounded-full `}>
        <div className='text-[18px] flex flex-col justify-center items-center'>
          <p className='font-medium flex flex-row  leading-[23px]'>
            <span className='text-gradient '>Get </span>
          <img className='ml-1 w-[23px] h-[23px] object-contain' src={arrowUp} alt="arr" />
          </p>
          <p className='text-gradient '>Started</p>
        </div>


      </div>

    </div>
  )
}

export default GetStarted
