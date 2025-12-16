import React, { useState, useEffect} from 'react'

function B4() {

  const[current, setCurrent] = useState(0);
  const[slide, setSlide] = useState(2);

  const products= [
    {
      name: 'Franceska Dress' ,
      price: '# 441,000',
      image:'./images/ii1.webp',
      color:'3 colors'

    },
     {
      name: 'Clara Cashmere Crew Cardigan' ,
      price: '# 314,100',
      image:'/images/ii2.webp',
      color:'5 colors'

    },
     {
      name: 'Cashmere Boyfriend Sweater' ,
      price: '# 314,100',
      image:'./images/ii4.webp',
      color:'2 colors'

    },
     {
      name: 'Maven Dress' ,
      price: '# 441,000',
      image:'./images/ii5.webp',
      color:'5 colors'

    },
     {
      name: 'Andy' ,
      price: '# 203,100',
      image:'./images/ii6.webp',
      color:'5 colors'

    },
     {
      name: 'Camille Velvet Dress' ,
      price: '# 547,900',
      image:'./images/ii7.webp',
      color:'7 colors'

    },
     {
      name: 'Soren Sheer Alpaca Sweater Top' ,
      price: '# 311,800',
      image:'./images/ii8.webp',
      color:'4 colors'

    },
    {
      name: 'Amy Regenerative Wool Sweater Set' ,
      price: '# 469,200',
      image:'./images/ii9.webp',
      color:'9 colors'

    },
  ];

  useEffect(()=> {
    const updatedSlides =() =>{
      if(window.innerWidth >= 768){
        setSlide(4);
      }else {
        setSlide(2);
      }
    };

    updatedSlides();
    window.addEventListener("resize", updatedSlides);
    return () =>window.removeEventListener("resize", updatedSlides);
    
  }, []);


  const totalSlides = Math.ceil(products.length / slide);

  const getCurrentProducts = () => {
    const start = current * slide;
        const end = start + slide;
        return products.slice(start, end);
  };

  return (
   <>
   <div className='mt-4'>
    <div className='grid grid-cols-2 md:grid-cols-4 md:ml-4 mx-2'>
      {getCurrentProducts().map((p, index) =>(       
        <div className=''>
          <div key={index} className='cursor-pointer'>
            <div>
              <img src={p.image} alt={p.name} className='  pr-2' />
            </div>

<div className='flex justify-between pr-2 pt-2'>
        <div>
              <div>
              <h3>{p.name}</h3>
            </div>

            <div>
              <p>{p.price}</p>
            </div>

            <div>
              <p>{p.color}</p>
            </div>            
            </div>

            <div>
          <i className="fas fa-shopping-bag text-xl"></i>
        </div>
</div>
            

            
        </div>

        
        </div>
      ))}
    </div>

    <div className='flex justify-center mt-4 space-x-2'>
      {Array.from({length: totalSlides}).map((_, i) => (
        <span key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 border  rounded-full md:hidden cursor-pointer ${i === current? "bg-gray-700" : "bg-white"}`}>  
        </span>
      ))}
    </div>

    <div className='flex justify-center mb-4 hidden md:block md:flex'>
      <div className='border p-3 hover:bg-black hover:text-white text-center w-40'>
      <h2>Show more</h2>
    </div>
    </div>
   </div>
   </>
  )
}

export default B4