import React, { Suspense } from "react"
import { Await, useOutletContext } from "react-router-dom"


export default function Cart(){
    const {cart, addToCart} = useOutletContext()
    //console.log(cart)

    return (
        <Suspense fallback={<p>Suspending</p>}>
            {cart.length > 0 ? 
            <div>
                {cart.map((item) => {
                    return (
                        <div key={item.id}>
                            <p>{item.name} - {item.price} </p>
                        </div>
                    )
                })}
            </div> : "Nothing to show here"}
        </Suspense>
    )   
}