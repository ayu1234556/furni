import React, { useState } from 'react'
import sofa from "../assets/sofa.png"
import table from "../assets/desk.png"
import doublebed from "../assets/double-bed.png"
import almirah from "../assets/storage-almirah.png"

const Section = () => {
    let [product ,setproduct]=useState([]);

function category(cat){
    fetch("http://localhost:5000/products")
  .then(response => response.json())
  .then(data => {
      const filtered=data.filter((item)=>{
       return item.category===cat;
      });
      setproduct(filtered);
  })
  .catch(error => console.log(error));
}

  return (
    <div>
        <div className="shadow-2xl  ml-2 mr-2 mb-2">
            <div className="  m-4 ">
                <div className="flex justify-center">
                    <span className="text-mist-600 text-3xl  ">Category</span></div>
                    <div className="  m-4 flex justify-center  ">
                        <div className=" rounded-2xl  w-60 h-40 m-6 shadow-2xl
                         hover:bg-green-300 hover: transition delay-100 ease-in-out " onClick={()=>category("sofa")}><img src={sofa} className='w-30 ml-13 mt-4'></img></div>
                        <div className="rounded-2xl shadow-2xl w-60 h-40 m-6 hover:bg-green-300 
                         hover: transition delay-100 ease-in-out"onClick={()=>category("table")}><img src={table} className='w-30 ml-13 mt-2'></img></div>
                        <div className="rounded-2xl shadow-2xl w-60 h-40 m-6 hover:bg-green-300 
                         hover: transition delay-100 ease-in-out"onClick={()=>category("bed")}><img src={doublebed} className='w-25 ml-15 mt-6'/></div>
                        <div className="rounded-2xl shadow-2xl w-60 h-40 m-6
                         hover:bg-green-300  hover: transition delay-100 ease-in-out"onClick={()=>category("almirah")}><img src={almirah} className='w-27 ml-15 mt-6'/></div>
                    </div>
                    <div className="flex flex-wrap m-4">

        {product.map((item) => (
          <div
            key={item.id}
            className="border w-60 p-4 m-2"
          >
            <p>{<img src={item.image} className='w-60 h-30'/>}</p>
            <h2 className="text-xl">{item.name}</h2>
            <p>Price: ₹{item.price}</p>
            <p>Category: {item.category}</p>
            
          </div>
        ))}

      </div>


            </div>
             
        </div>
       
      
    </div>
  )
}

export default Section
