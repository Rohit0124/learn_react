import React from 'react';
import Samsung from '../../Img/Samsung.png'

const home = ({ product }) => {
  return (
   <div>
   <div className='home-container'>
      <img src={product.productImage} alt={product.productTitle} />
      <div>
        <h2>{product.productTitle}</h2>
        <button className='home-bt'>4.6*</button>
        <ul type="circle">
         <li>12 GB Ram | 256 GB ROM</li>
         <li>15.75 cm (6.2 inch) Full HD+ Display</li>
         <li>50MP + 10MP + 12MP | 12MP Front Camera</li>
         <li>4000 mAh Battery</li>
         <li>8 Elite for Galaxy Processor</li>
         <li>1 Year Manufacturer Warranty for Device And 6 Months for In-Box Accessories</li>
       </ul>
      </div>
      <div className='detail'>
        <h2>₹80,999</h2>
        <p>Free Delivery</p>
        <h4>Save Extra with Combo Offer</h4>
        <h3>Upto ₹49,150 Off on Exchange</h3>
      </div>
   </div>
   </div>
  )
}

export default home

