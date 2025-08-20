 import Logo from "../assets/logo.png"
 import { IoIosHome } from "react-icons/io";
 import { FaSearch } from "react-icons/fa";
 function Menu(){

    return (
        <>
         <nav className="  flex mx-20 my-10 gap-10 ">
             <div>
                <img src={Logo} alt="" />
             </div>
             <div className="mt-5">
                <ul className="flex  gap-10 text-[10px] opacity-75">
                    <li><a href="#"><IoIosHome className="opacity-70 text-[10px]"/></a></li>
                    <li><a href="#">Study</a></li>
                    <li><a href="#">Research</a></li>
                    <li><a href="#">Collaborate</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Connect</a></li>

               <div className="flex relative items-center w-5 left-70"><FaSearch className="absolute left-3 text-gray-500 opacity-70"/><input type="text" placeholder="  Search" className="w-50 h-15 pl-10 pr-4 py-2 border border-gray-400 rounded-xl opacity-80 focus:opacity-100 focus:border-blue-500 outline-none"/></div>

                </ul>
             </div>
         </nav>
        </>
    )
 }

 export default Menu;