import React, {useState, useEffect} from "react";


export default function Promo() {
 const messages = [
   <span>Free express shipping. </span>,
   <span>Heard you wanted more. <em>Plus</em>  camille Rowe  is <span className="underline"> here.</span> </span>,
   <span>Our Sustainability Report is here. <a href="" className="underline">Read it.</a> </span>,
  
 ];
 
 const [currentIndex, setCurrentIndex] = useState(0);
 const [isAnimating, setIsAnimating] = useState(false);

 useEffect(() => {
   const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % messages.length);
        setIsAnimating(false);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
 },[messages.length]); 

 return (
   <div className="w-full bg-amber-100 text-black flex items-center justify-center h-8">
      <div className={`text-xs sm:text-sm font-light tracking-wide transition-all duration-300 ${
            isAnimating ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
          }`}>
            {messages[currentIndex]}
      </div>
   </div>

 );
}

