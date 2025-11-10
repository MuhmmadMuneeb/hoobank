import { apple,bill,google } from "../assets"
import styles,{layout} from "../style"

const Billing = () => {
  return (
   <section id="product" className={layout.sectionReverse}>
    <div className="relative ">
      <img src={bill} alt="billing" className="  h-[80%] relative z-20" />
      <div className="absolute -left-1/2 white__gradient w-[50%] h-[50%] top-0  z-3 rounded-full"/>
      <div className="absolute -left-1/2 pink__gradient w-[50%] h-[50%] bottom-10 z-0 rounded-full"/>
    </div>
    <div className="">
      <h2 className="text-[50px] font-bold text-white leading-20">Easily control your billing & invoicing.</h2>
      <p className="max-w-[400px] text-gray-500 mt-5">Elit enim sed massa etiam. Mauris eu adipiscing ultrices ametodio aenean neque. Fusce ipsum orci rhoncus aliporttitor integer platea placerat.</p>
      <div className="flex items-center flex-wrap sm:mt-10">
        <img src={apple} alt="apple pay" className="w-[128px] h-[42px] object-contain cursor-pointer" />
        <img src={google} alt="google pay" className="w-[128px] h-[42px] ml-5 object-contain  cursor-pointer" />

      
      </div>
    </div>

   </section>
  )
}

export default Billing
