import { useState } from "react"
import Button from "./Button"
import { FaArrowRight } from "react-icons/fa";
import { HiMiniEye } from "react-icons/hi2";

const Hero = () => {



  return (

    <div className="bg-[linear-gradient(168deg,#fccb90,#d57eeb,hsl(156.1,60.09175739772352%,55.80872525892625%))]"> 
       
 
        <div className="max-w-330 mx-auto flex pt-10 h-screen">

          <div className="w-[50%] pt-40">

            <h1 className="text-7xl font-bold">React Course For Beginners</h1>

            <h3 className="text-xl font-medium mt-5">Learn to develop website</h3>

                <div className="flex gap-6 mt-5">
            
                         <button className=' flex items-center gap-2  py-3 px-4 bg-[#1A2235] text-white rounded-2xl hover:scale-105 transition duration-300'>
                          
                          <HiMiniEye />
                          Watch Videos
       
                         </button>

                          <button className=' flex items-center gap-2 font-semibold py-3 px-4 bg-blue-500 text-white rounded-2xl hover:scale-105 transition duration-300'>
                            <FaArrowRight />
                            Learn More
       
                         </button>
                             
                </div>

          </div>
          <div className="w-[50%]">
            <img src="./src/assets/images/student.png"  className="h-full"/>
          </div>
       
        </div>

    </div>
      
 
  )
}

export default Hero