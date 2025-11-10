import React from 'react'
import { stats } from '../constant'
import styles from '../style'

const Stats = () => {
  return (
   <section className={`${styles.flexCenter} flex row flex-wrap sm:mb-20 mb-6`}>
    {stats.map((stat)=>(
      <div key={stat.id} className={`flex-1 flex justify-start items-center flex-row m-3 text-white `}>
          <h4 className='font-semibold font-poppins text-[30px] leading-[43px] text-white'>{stat.value}</h4>
          
          <p className='font-normal font-poppins text-[15px] leading-[20px] text-gradient uppercase'>{stat.title}</p>

          
      </div>
    ))}

   </section>
  )
}

export default Stats
