import React from 'react'

function B2() {
  return (
    <>
    <div className='text-center px-4 py-6 cursor-pointer '>
        <p className='font-extrabold text-2xl md:text-3xl  mx-auto'>
            Being naked is the #1 most sustainable option. We're #2.
        </p>
    </div>
    <nav className='md:hidden'>
      <div className='grid grid-cols-2 items-center justify-around text-lg font-bold mx-auto gap-x-4'>
        <div className='flex flex-col'>
        <p className='border-b border-t py-4 text-center'>Dresses</p>
        <p className='border-b py-4 text-center'>sweaters</p>
        <p className='border-b py-4 text-center'>Shoes</p>
        </div>
       <div className='flex flex-col'>
        <p className='border-b border-t py-4 text-center'>Tops</p>
        <p className='border-b py-4 text-center'>Jeans</p>
        <p className='border-b py-4 text-center'>Bags</p>
       </div>
      
    </div>
    </nav>
  
  <div className='grid grid-cols-2 text-center py-8 mx-auto md:grid-cols-4 gap-4 font-bold md:text-xl
    '>
    <div>
     <img src="./images/d1.jpg" alt="" />
     <p>New This Week</p>
    </div>
    <div>
     <img src="./images/d2.jpg" alt="" />
     <p>Bestsellers</p>
    </div>
    <div>
     <img src="./images/d3.jpg" alt="" />
     <p>Date Night</p>
    </div>
    <div>
     <img src="./images/d4.jpg" alt="" />
     <p>Shoes</p>
    </div>
   
  </div>

  <div className='relative w-full h-screen cursor-pointer'>
    <img src="./images/t1.webp" alt=""  className="w-full h-full z-0 object-cover md:hidden"/>

     <img src="./images/t2.jpg" alt=""  className="w-full h-full z-0 object-cover hidden md:block"/>

     <div className='z-10 inset-0 text-white flex items-center justify-center absolute text-2xl font-bold md:text-4xl'>
    <p className='pr-2'>
        <i className="fa-solid fa-arrow-right"></i>
    </p>
    <h2 className=' '>
        Shop new
    </h2>
   </div>
  </div>
  
    </>
  ) 
}

export default B2