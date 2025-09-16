//  import React, { useContext } from 'react'
//  import {ShopContext} from '../Context/ShopContext'
// import { useParams } from 'react-router-dom';
// import { Breadcrums } from '../Components/Breadcrums/Breadcrums';
 
//  export const Product = () => {
//   const {all_product}=useContext(ShopContext);
//   const {productid}=useParams();
//   const product=all_product.find((e)=>e.id === Number(productid));
//    return (
// <div>
//   <Breadcrums product={product} />
// </div>
//    )
//  }
 
import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { useParams } from 'react-router-dom'
import { Breadcrums } from '../Components/Breadcrums/Breadcrums'
import { Productdisplay } from '../Components/ProductDisplay/Productdisplay';
import { DescriptionBox } from '../Components/DescriptionBox/DescriptionBox';
// import './Product.css'   // create this file for styling

export const Product = () => {
  const { all_product } = useContext(ShopContext);
  const { productid } = useParams();
  const product = all_product.find((e) => e.id === Number(productid));

  if (!product) {
    return <div style={{ padding: "20px" }}>⚠️ Product not found</div>;
  }

  return (
    <div className="product-page">
      {/* Breadcrumbs */}
      <Breadcrums product={product} />
      <Productdisplay product={product}/>
      <DescriptionBox/> 
      
    </div>
  );
};


// <div className="product-container">
//         {/* Product Image */}
//         <div className="product-image">
//           <img src={product.image} alt={product.name} />
//         </div>

//         {/* Product Details */}
//         <div className="product-details">
//           <h2>{product.name}</h2>
//           <p className="category">Category: {product.category}</p>

//           <div className="prices">
//             <span className="new-price">${product.new_price}</span>
//             <span className="old-price">${product.old_price}</span>
//           </div>

//           <p className="description">
//             Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
//             You can replace this with real product details.
//           </p>

//           <button className="add-to-cart-btn">Add to Cart</button>
//         </div>
//       </div>