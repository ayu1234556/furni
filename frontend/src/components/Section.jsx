import React, { useState } from 'react'
import sofa from "../assets/sofa.svg"
import table from "../assets/table.svg"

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
        <div className="border-2 border-black border-solid  h-100 ml-2 mr-2">
            <div className="border-2 border-black border-solid h-70 m-4 ">
                <div className="flex justify-center">
                    <span className="text-2xl text-amber-800  underline">Category</span></div>
                    <div className="border-2 border-solid border-black h-40 m-2 flex justify-center  ">
                        <div className="border-2 border-solid border-black w-40 h-30 m-2 hover:bg-green-300" onClick={()=>category("sofa")}><img src={sofa} className='w-20 ml-8 mt-4'></img></div>
                        <div className="border-2 border-solid border-black w-40 h-30 m-2 hover:bg-green-300"onClick={()=>category("table")}><img src={table} className='w-20 ml-8 mt-4'></img></div>
                        <div className="border-2 border-solid border-black w-40 h-30 m-2 hover:bg-green-300"onClick={()=>category("bed")}></div>
                        <div className="border-2 border-solid border-black w-40 h-30 m-2 hover:bg-green-300"onClick={()=>category("almirah")}></div>
                    </div>

            </div>

        </div>
        <div className="flex flex-wrap m-4">

        {product.map((item) => (
          <div
            key={item.id}
            className="border w-60 p-4 m-2"
          >
            <h2 className="text-xl">{item.name}</h2>
            <p>Price: ₹{item.price}</p>
            <p>Category: {item.category}</p>
            {/* <p>image:{item.image}</p> */}
          </div>
        ))}

      </div>
      
    </div>
  )
}

export default Section
