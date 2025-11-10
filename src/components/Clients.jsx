import React from 'react'
import { clients } from '../constant'
import styles from '../style'

const Clients = () => {
  return (
    <div className={`${styles.flexCenter} my-4`}>
      <div className={`${styles.flexCenter} flex-wrap w-full `}>

      {clients.map((client)=>(
        <div className={`flex-1 ${styles.flexCenter} sm:min-w-[192px] min-w-[120px]  cursor-pointer`} key={client.id}>
          <img src={client.logo} alt="" className='sm:w-[192px] w-[100px] object-contain'/>
          

        </div>
      ))}
      </div>
      
    </div>
  )
}

export default Clients
