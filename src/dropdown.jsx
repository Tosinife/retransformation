import React, {useState} from 'react'

function Dropdown() {
    const [menu, setMenu] = useState(null);

    const items = {
        new:{
            title: 'New',
            columns: [
                {
                    heading: '',
                    links: ['All New', 'New This Week']
                },
                 {
                    heading: '',
                    links: ['New Dresses', 'New Tops', 'New Denim', 'New Sweaters', 'New Outwears',  'New Shoes', 'New Bags',]
                },
                {
                    heading: '',
                    links: ['The Fall Edit', 'Fall Dresses', 'The Essentials Edit', 'Date Night', 'Lace',  'Silk', 'Polka Dots',]
                },
            ],
             images: [
                { src: "./images/n2.webp", alt: "", caption: "The Edit Fall" },
                { src: "./images/n1.webp", alt: "", caption: "Ref x Camille Rowe" },
                ],

        },

        clothing:{
            title: 'Clothing',
            columns: [
                {
                    heading: '',
                    links: ['All Clothing', 'New Clothing','Bestsellers', 'Back in Stock']
                },
                 {
                    heading: '',
                    links: ['Dresses', 'Tops', 'Pants', 'Skirts', 'Jeans',  'Shorts', 'Two-Piece Sets', 'Jumpsuits']
                },
                {
                    heading: '',
                    links: ['sweaters', 'Pajamas', 'Outerwear', 'Patagonia', 'Loungewear',  'Swim', 'Socks and Hosiery']
                },
                 {
                    heading: '',
                    links: ['Petites', 'Extended sizes']
                },
            ],
             images: [
                { src: "./images/c1.webp", alt: "", caption: "Bestsellers" },
                { src: "./images/c2.webp", alt: "", caption: "Two-Piece Sets" },
                     ],

        },

        Dresses:{
            title: 'Dresses',
            columns: [
                {
                    heading: '',
                    links: ['All Dresses', 'New Dresses','Best of Dresses', 'The Ocassion Shop']
                },
                 {
                    heading: '',
                    links: ['Long Dresses', 'Midi Dresses', 'Short Dresses']
                },
                {
                    heading: '',
                    links: ['Occasion Dresses', 'Fall Dresses', 'Knit Dresses', 'Silk Dresses', 'Linen Dresses']
                },
                 {
                    heading: '',
                    links: ['Floral Dresses', 'White Dresses', 'Black Dresses']
                },
            ],
             images: [
                { src: "./images/dr1.webp", alt: "", caption: "Bestsellers" },
                { src: "./images/dr2.webp", alt: "", caption: "Two-Piece Sets" },
                     ],

        },

        tops:{
            title: 'Tops',
            columns: [
                {
                    heading: '',
                    links: ['All Tops', 'New Tops', 'Best of Tops']
                },
                 {
                    heading: '',
                    links: ['Long Sleeve Tops', 'short Sleeve Tops', 'Sleeveless Tops', 'Tees', 'Button Up Shirts',  'Bodysuits']
                },
                {
                    heading: '',
                    links: ['Knit Tops', 'Silk Tops', 'Linen Tops']
                },
            ],
             images: [
                { src: "./images/to1.jpg", alt: "", caption: "The Edit Fall" },
                { src: "./images/to2.webp", alt: "", caption: "Ref x Camille Rowe" },
                ],

        },

        jeans:{
            title: 'Jeans',
            columns: [
                {
                    heading: '',
                    links: ['All Denim', 'All Jeans', 'New Denim', 'Best of Denim', 'Ref Jeans Fit Guide']
                },
                 {
                    heading: '',
                    links: ['Straight Leg Jeans', 'Wide Leg Jeans', 'Relaxed Fit Jeans', 'Cropped Jeans']
                },
                {
                    heading: '',
                    links: ['Denim Dresses', 'Denim Jackets', 'Denim Tops', 'Denim Skirts', 'Denim Shorts']
                },
            ],
             images: [
                { src: "./images/j1.webp", alt: "", caption: "The Edit Fall" },
                { src: "./images/j2.jpg", alt: "", caption: "Ref x Camille Rowe" },
                ],

        },

        sweaters:{
            title: 'Sweaters',
            columns: [
                {
                    heading: '',
                    links: ['All Sweaters', 'New Sweaters', 'Best of Sweaters']
                },
                 {
                    heading: '',
                    links: ['Cardigans', 'Pullover Sweaters', 'Sweaters Dresses', 'Sleeveless Sweaters', 'Sweatshirts']
                },
                {
                    heading: '',
                    links: ['Cashmere', 'Wool', 'Cotton']
                },
            ],
             images: [
                { src: "./images/sw1.jpg", alt: "", caption: "The Edit Fall" },
                { src: "./images/sw1.jpg", alt: "", caption: "Ref x Camille Rowe" },
                ],

        },

        Weddings:{
            title: 'Weddings',
            columns: [
                {
                    heading: '',
                    links: ['All Weddings + Parties', 'Bridal Salon']
                },
                 {
                    heading: '',
                    links: ['Wedding Guest Dresses', 'Bridal Dresses', 'Bridesmaid Dresses', 'Occasion Shoes']
                },
                {
                    heading: '',
                    links: ['Black Tie', 'Bachelorette', 'Honeymoon']
                },
            ],
             images: [
                { src: "./images/w1.jpg", alt: "", caption: "The Edit Fall" },
                { src: "./images/w1.jpg", alt: "", caption: "Ref x Camille Rowe" },
                ],

        },

        shoes:{
            title: 'Shoes',
            columns: [
                {
                    heading: '',
                    links: ['All Shoes', 'New Shoes', 'Best of Shoes', 'The Shoes Shop']
                },
                 {
                    heading: '',
                    links: ['Boots', 'Flats', 'Heels', 'Loafers', 'Sandals',  'Sneakers']
                },
                {
                    heading: '',
                    links: ['Knee Boots', 'Ankle Boots', 'Ballet Flats', 'Western Boots', 'Suede Shoes']
                },
            ],
             images: [
                { src: "./images/s1.jpg", alt: "", caption: "The Edit Fall" },
                { src: "./images/s2.jpg", alt: "", caption: "Ref x Camille Rowe" },
                ],

        },

        accesssories:{
            title: 'Accesssories',
            columns: [
                {
                    heading: '',
                    links: ['All Bags', 'New Bags', 'Best of Bags']
                },
                 {
                    heading: '',
                    links: ['Shoulder Bags', 'Totes', 'Mini Bags', 'Bucket Bags']
                },
                {
                    heading: '',
                    links: ['Everyday Bags', 'Occasion Bags', 'Vacation Bags', 'Workwear Bags']
                },
                {
                    heading: '',
                    links: ['All Jewelry', 'All Sunglasses', 'Socks and Hosiery']
                },
            ],
             images: [
                { src: "./images/ac1.webp", alt: "", caption: "The Edit Fall" },
                { src: "./images/ac2.jpg", alt: "", caption: "Ref x Camille Rowe" },
                ],

        },

        holiday:{
            title: 'Holiday',
            columns: [
                {
                    heading: '',
                    links: ['All Holiday', 'All Sweaters', 'All Pajamas']
                },
                 {
                    heading: '',
                    links: ['Holiday Dresses', 'Holiday Dresses', 'Party Time', 'Vintage-Inspired', 'Occasion Shoes',  'OccasionBags', 'Accessories',]
                },
                {
                    heading: '',
                    links: ['Silk', 'Velvet', 'Lace']
                },
            ],
             images: [
                { src: "./images/ho1.webp", alt: "", caption: "The Edit Fall" },
                { src: "./images/ho2.webp", alt: "", caption: "Ref x Camille Rowe" },
                ],

        },

        curated:{
            title: 'Curated',
            columns: [
                {
                    heading: '',
                    links: ['Feautured Edits', 'Ref Under $200', 'Ref Under $100']
                },
                 {
                    heading: '',
                    links: ['Ref x Camille Rowe', 'Ref x Nara Smith', 'Ref x Devon Lee Carlson', 'Ref x Jimmy Fairly',
                     'By @styledsara', 'The collection', 'Patagonia']
                },
                {
                    heading: '',
                    links: ['The Fall Edit', 'Workwear', 'Good for Boobs', 'Date Night', 'Romance Yourself',  'The Essentials Edits', 'Polka Dots']
                },
                {
                    heading: '',
                    links: ['Knits', 'Silk', 'Lace', 'Linen', 'Leather',  'deadstock', 'Suede']
                },
            ],
             images: [
                { src: "./images/cu1.webp", alt: "", caption: "The Edit Fall" },
                { src: "./images/cu2.jpg", alt: "", caption: "Ref x Camille Rowe" },
                ],

        },

    };

    return (

        <div className='relative'>
            <nav className=''>

            <div className='flex justify-between items-center space-x-6'>
                {Object.entries(items).map(([key, item]) => (
                    
                    <div 
                    key={key}
                    className='relative'
                    onMouseEnter={() => setMenu(key)}
                    onMouseLeave={() => setMenu(null)}>
                        <button className='font-bold  hover:underline'>
                            {item.title}
                        </button>

                
                        
                    </div>
                    
                ))}

               
                
            </div>
              
        </nav>

        {menu && (
                  <div className='fixed  left-0 right-0 flex flex-row bg-amber-50 z-50  justify-between border-b font-normal h-[350px]'
                  onMouseEnter={() => setMenu(menu)}
                  onMouseLeave={() => setMenu(null)}>
                    
                    <div className='flex gap-16 px-8 py-5'>
                    {items[menu].columns.map((column, i) => (<div 
                    key = {i}
                    className=''>
                        {column.heading && (
                            <h4>{column.heading}</h4> 
                        )}
                       <ul className='space-y-2 flex flex-col'>
                        {column.links.map((link, linkI) => (<li key={linkI}>
                            <a href=""
                            className='hover:underline flex '>
                               
                                {link}
                            </a>
                        </li>
                    ))}
                       </ul>
                    </div>
                ))}
                  </div>  
                    <div className='flex gap-6 px-6 py-5'>
                    {items[menu].images.map((image, imgI) => (
                        <div className='w-[200px]' key={imgI}>
                <a href="">
                    <div>
                             <img src={image.src} alt={image.alt} 
                    className='h-[230px] w-[150px]'/>
                    </div>
                   
                    <p className=''>
                        {image.caption}
                    </p>
                </a>
            </div>
                    ))}
                </div> 
                  
                  </div>
                  
                )
                
                }

        </div>
        
    )
}

export default Dropdown;