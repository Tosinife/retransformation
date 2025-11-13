import React, { useState } from 'react'

function B3() {

  const[current, setCurrent] = useState(0);

  const products= [
    {
      name: 'Belden Dress' ,
      price: '# 469,200',
      image:'./images/oo1.webp'

    },
     {
      name: 'Walton Cashmere V-neck' ,
      price: '# 422,000',
      image:'./images/oo2.webp'

    },
     {
      name: 'Topanga Dress' ,
      price: '#280,300',
      image:'./images/oo3.webp'

    },
     {
      name: 'Nancy Knee Boot' ,
      price: '# 705,400',
      image:'./images/oo4.webp'

    },
     {
      name: 'Jilian Silk Top' ,
      price: '# 233,100',
      image:'./images/oo5.webp'

    },
     {
      name: 'Camille Velvet Dress' ,
      price: '# 547,900',
      image:'./images/oo6.webp'

    },
     {
      name: 'Soren Sheer Alpaca Sweater Top' ,
      price: '# 311,800',
      image:'./images/ii9.webp'

    },
    {
      name: 'Amy Regenerative Wool Sweater Set' ,
      price: '# 469,200',
      image:'./images/ii10.webp'

    },
  ];

  const productPerSlide = 2
  const totalSlides = Math.ceil(productPerSlide.length / productPerSlide);

  const getCurrentProducts = () => {
    const start = currentSlide * productPerSlide;
        const end = start + productPerSlide;
        return products.slice(start, end);
  };

  return (
   <>
   <div>
    
   </div>
   </>
  )
}

export default B3