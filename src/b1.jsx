import React from 'react'


function B1() {
  return (
    <div className='relative w-full h-screen cursor-pointer'>
   <img src = "./images/3.jpg" alt="collection 1" className="w-full h-full z-0 object-cover md:hidden"/>

    <img src = "./images/2.jpg" alt="collection 2" className="w-full z-0 h-full object-cover hidden md:block"/>

   <div className='absolute z-10 inset-0 text-white  flex flex-col items-center justify-center'>
    <h2 className='text-2xl '>
        The Holiday Collection
    </h2>
    <p className='text-sm'>
        <i className="fa-solid fa-arrow-right"></i> <span className='mx-4'>Beat Mariah to the punch</span>
    </p>
   </div>
    </div>

    
  )
}

export default B1