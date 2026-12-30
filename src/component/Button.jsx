import { LuDownload } from "react-icons/lu";


const Button = ({text, className}) => {
  return (
     <div className="">

        <button className={`${className}`}>{text}

         <LuDownload />
        </button>

     </div>
  )
}

export default Button