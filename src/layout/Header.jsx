import logo from '../assets/images/logo.png'
import Button from '../component/Button';
import Image from '../component/Image';
import { LuDownload } from "react-icons/lu";
import { SiFacebook } from "react-icons/si";
import { FaGithub } from "react-icons/fa6";
import { Link } from 'react-router-dom';
// import About from '../pages/About';

const Header = () =>{
    return(

   
   <div className="bg-[#243049] py-7 fixed w-full">

         <div className="flex justify-between max-w-330 mx-auto items-center">

            <div className="flex items-center gap-3">
                <Link to={'/'}><Image imgSrc={logo}/></Link>
                <SiFacebook className='text-2xl text-white' />
            </div>
            <div className="">

                <ul className='flex gap-10 text-white'>
                    <li className='cursor-pointer hover:font-bold hover:underline transition duration-300'><Link to={'/'}>Home</Link> </li>
                    <li className='cursor-pointer hover:font-bold transition duration-300'><Link to={'/about'}>About</Link></li>
                    <li className='cursor-pointer hover:font-bold transition duration-300'><Link to={'/skills'}>Skills</Link></li> 
                    <li className='cursor-pointer hover:font-bold transition duration-300'><Link to={'/projects'}>Projects</Link></li>
                    <li className='cursor-pointer hover:font-bold transition duration-300'><Link to={'/experience'}>Experience</Link> </li>
                    <li className='cursor-pointer hover:font-bold transition duration-300'><Link to={'/contact'}>Contact</Link></li>
                </ul>

            </div>
            <div className="flex items-center gap-3">

             <button className='font-semibold flex items-center gap-2  py-3 px-4 bg-[#1A2235] text-white rounded-2xl hover:bg-amber-600 transition duration-300'>Download CV
                <LuDownload />
             </button>

             <FaGithub className='text-3xl text-white' />
                 
            </div>

         </div>



   </div>

   

    )
}

export default Header;