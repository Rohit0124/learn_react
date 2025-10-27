import React from 'react'
import Home from './Components/Home/home'
import productImage from './Img/Samsung.png'

const products = [
  {
    productImg: productImage,
    productTitle: 'Samsung M35'
  },
  {
    productImg: productImage,
    productTitle: 'Samsung M36'
  },
  {
    productImg: productImage,
    productTitle: 'Samsung M37'
  },
  {
    productImg: productImage,
    productTitle: 'Samsung M38'
  },
  {
    productImg: productImage,
    productTitle: 'Samsung M39'
  },
  {
    productImg: productImage,
    productTitle: 'Samsung M40'
  },
  {
    productImg: productImage,
    productTitle: 'Samsung M41'
  },
  {
    productImg: productImage,
    productTitle: 'Samsung M35'
  },
  {
    productImg: productImage,
    productTitle: 'Samsung M35'
  },
  {
    productImg: productImage,
    productTitle: 'Samsung M35'
  },
  {
    productImg: productImage,
    productTitle: 'Samsung M35'
  },
]

function App  ()  {
  return (
    <div>
      {
        products.map((product, index) => (
          <Home key={`product-card-${index}`} product={product}/>
        ))
      }
    </div>
  )
}

export default App
