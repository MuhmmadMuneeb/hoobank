import React from 'react'
import { card } from "../assets"
import styles, { layout } from "../style"
import Button from './Button'

const Carddeal = () => {
  return (
    <section className="flex justify-around items-center md:flex-row flex-col">
      <div className="  ">
        <h2 className="text-[50px] font-bold text-white leading-20 ">Find a better card deal in few easy steps.</h2>
        <p className="max-w-[400px] text-gray-500 mt-5">Arcu tortor, purus in mattis at sed integer faucibus. Aliquet quis aliquet eget mauris tortor.ç Aliquet ultrices ac, ametau.</p>
        <Button styles={"mt-10 rounded-[10px]"}/>
      </div>
      <div className="">
        <img src={card} alt="billing" className="  h-[80%] relative z-20" />
      </div>

    </section>
  )
}

export default Carddeal
