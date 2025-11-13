import React, {useEffect, useState} from 'react'
import Promo from './promo'
import Dropdown from './dropdown'

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll =() =>{
        if (window.scrollY > 8) {
            setIsScrolled(true);
        } else {
            setIsScrolled(false);
        }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll); 
 },[]);
   
    return (
    <>
    <Promo/>

    <div className={`fixed left-0 w-full z-50 transition-all duration-100 ${isScrolled ? "top-0" : "top-8"} bg-gray-300 xl:hidden flex items-center justify-between px-3`}>
        <div className='flex h-10 items-center justify-start gap-5 flex-1'>
         <div id="hamburger" className="group flex flex-col w-5 h-5  justify-between cursor-pointer ml-2"> 
                    <span className="threeLine block bg-black h-0.5 w-full rounded-sm transform transition-all duration-300 ease-in-out origin-center group-[.open]:rotate-45 group-[.open]:translate-y-1.5"></span> 
                    <span className="threeLine block bg-black h-0.5 w-full rounded-sm transition-all duration-300 ease-in-out group-[.open]:opacity-0"></span> 
                    <span className="threeLine block bg-black h-0.5 w-full rounded-sm transform transition-all duration-300 ease-in-out origin-center group-[.open]:-rotate-45 group-[.open]:-translate-y-1.5"></span> 
        </div>
        <button className='cursor-pointer'>
            <i className="fa-regular fa-user"></i>
        </button>
        </div>
       
       <div className=' '>
           <button className=' text-xl font-semibold cursor-pointer'>
        Reformation
       </button>
       </div>
    
       <div className='flex items-center gap-5 flex-1 justify-end'>
        <button className='cursor-pointer'>
        <i className="fa-solid fa-magnifying-glass"></i>
        </button>
        <button className='cursor-pointer '>
             <i className="fas fa-shopping-bag text-xl"></i>
        </button>
       </div>

    </div>

    <div className='hidden xl:block'>
    <div className='flex justify-between items-center px-6'>
        <div className='h-16 py-4'>
            <button className='font-semibold text-3xl '>Reformation</button>
        </div>

        <div className='flex gap-6 items-center [&>a]:hover:underline'>
            <a href="">Sustainability</a>
            <a href="">Our stores</a>
            <a href="">Sign in</a>

            <div>
                <i className="fa-regular fa-heart"></i>
            </div>
            <div>
                <i className="fas fa-shopping-bag text-xl"></i>
            </div>
        </div>
    </div>

    <div className='flex justify-between items-center px-6 border-y border-t-gray-200 h-12 font-bold text-lg'>
        <Dropdown/>
        {/* <div className='[&>a]:hover:underline flex  items-center space-x-6'>
    <a href="">New</a>
    <a href="">Clothing</a>
    <a href="">Dresses</a>
    <a href="">Tops</a>
    <a href="">Jeans</a>
    <a href="">Sweaters</a>
    <a href="">Weddings</a>
    <a href="">Shoes</a>
    <a href="">Accessories</a>
    <a href="">Holiday</a>
    <a href="">Curated</a>
        </div> */}
  

    <div className='flex border-b border-black pb-1 items-center mb-2 text-black'>
        <input type="text" placeholder=' Search' className='text-black placeholder-black'/> 
        <i className="fa-solid fa-magnifying-glass hover:cursor-pointer"></i>
    </div>
    </div>
    </div>

  
    </>

    
  )
     
       
}







