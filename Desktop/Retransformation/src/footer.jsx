import React from 'react'
import { faArrowDown } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function Footer() {
  return (
    <>
        <div className="bg-gray-100 grid grid-cols-3 md:grid-cols-2 lg:grid-cols-4 text-center">
  
  <div className="m-4 flex flex-col items-center">
    <i className="fa-solid fa-box"></i>
    <h2 className="font-bold text-lg">Free shipping</h2>
    <p className="text-xs">Oh, and we updated our return policy</p>
  </div>

  <div className="m-4 flex flex-col items-center">
    <i className="fa-solid fa-location-dot"></i>
    <h2 className="font-bold text-lg">Ref stores</h2>
    <p className="text-xs">we're all over the places</p>
  </div>

  <div className="m-4 flex flex-col items-center">
    <i className="fa-regular fa-cloud"></i>
    <h2 className="font-bold text-lg whitespace-nowrap">Committed to climate action</h2>
    <p className="text-xs">and we have big plans</p>
  </div>

  {/* 4th item */}
  <div className="m-4 hidden md:flex flex-col items-center col-span-full">
    <i className="fa-regular fa-message"></i>
    <h2 className="font-bold text-lg">Customer love</h2>
    <p className="text-xs">We got you via email or text</p>
  </div>

</div>


        <div className='mx-7 my-4'>
            <p className='text-xs font-semibold'>We make great emails</p>

            <div className='mt-2'>
                <input type="text" placeholder='give us your email' className='border w-4/5 h-12'/>
            <button className='bg-black text-white h-12 w-24'>Sign up</button>
            </div>
        </div>
        <div className='m-5'>
            <i class="fa-brands fa-instagram m-2"></i>
            <i class="fa-brands fa-tiktok m-2"></i>
            <i class="fa-brands fa-pinterest m-2"></i>
            <i class="fa-brands fa-facebook m-2"></i>
            <i class="fa-brands fa-youtube m-2"></i>
        </div>
        <div className="font-bold flex flex-col lg:flex-row">
  
  {/* First two columns (always side-by-side) */}
  <div className="flex">
    <div className="flex flex-col">
      <a className="mx-8">About Ref</a>
      <a className="mx-8">Stores</a>
      <a className="mx-8">Careers</a>
      <a className="mx-8">Affiliates</a>
    </div>

    <div className="flex flex-col">
      <a className="mx-8">FAQ</a>
      <a className="mx-8">Contact</a>
      <a className="mx-8">Size guide</a>
      <a className="mx-8">E-gift cards</a>
    </div>
  </div>

  {/* Third column */}
  <div className="flex flex-col mt-6 lg:mt-0">
    <a className="mx-8">Sign in</a>
    <a className="mx-8">Returns & exchanges</a>
    <a className="mx-8">Order lookup</a>
    <a className="mx-8">
      Nigeria <i className="fa fa-angle-down" aria-hidden="true"></i>
    </a>
  </div>

</div>

        <div className='text-xs flex flex-wrap justify-center m-4 gap-4'>
            <a href="">Do not sell or share my info</a>
            <a href="">Terms</a>
            <a href="">Privacy</a>
            <a href="">California Privacy Notice</a>
            <a href="">sitemap</a>
            <a href="">Accessibility</a>
            <a href="">CA Supply Chain</a>
        </div>
        <div className='text-xs flex justify-center mb-4'>
            <p>© 2025 Reformation</p>
        </div>
    </>
    
  )
}

export default Footer