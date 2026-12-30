import { Await, defer, useLoaderData, Link, useSearchParams } from "react-router-dom"
import { getItems } from "./api"
import { Suspense } from "react"
import React from "react"



//const [cart, setCart] = React.useState([])
export default function Home(){
    const allItems = useLoaderData()
    const [searchParams, setSearchParams] = useSearchParams()

    const filter = searchParams.get('category')
    //console.log(filter)

    /*function loadedVans(items){

                const sorted  = filter ? items.filter((item) => item.category === filter) : items
                return (
                    
                    sorted.map((item) => {
                        return (
                            <div key={item.id} className="flex flex-row flex-wrap m-4" >
                                <div>
                                    <Link to={`items/${item.id}`} >
                                        <img src={item.imageUrl} />
                                        <span>{item.stock}</span>
                                    </Link>
                                    <div>
                                        <p>{item.name}</p>
                                        <p>{item.price}</p>
                                        <p>{item.category}</p>
                                        <div>
                                            <Link><button ></button></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                )
        }*/

    return (
            <Suspense fallback={<div>Loading.....</div>}>
                <div>
                    <button onClick={() => setSearchParams({})}>All</button>
                    <button onClick={() => setSearchParams({category:'trousers'})}>trousers</button>
                    <button onClick={() => setSearchParams({category:'footwears'})} >shoes</button>
                    <button onClick={() => setSearchParams({category:'tops'})} >tops</button>
                </div>
                <Await resolve={allItems.items}>
                    {
                        (items) => {

                            const sorted  = filter ? items.filter((item) => item.category === filter) : items
                            
                            const PRODUCTS = sorted.map((item) => {
                                return (
                                    <div key={item.id} className="flex flex-row flex-wrap m-4" >
                                        <div>
                                            <Link to={`items/${item.id}`} >
                                                <img src={item.imageUrl} />
                                                <span>{item.stock}</span>
                                            </Link>
                                            <div>
                                                <p>{item.name}</p>
                                                <p>{item.price}</p>
                                                <p>{item.category}</p>
                                                <div>
                                                    <Link><button>Add To Cart</button></Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })
                            return <section>{PRODUCTS}</section>
                        }
                    }
                </Await>
            </Suspense>
    )
}

export async function loader(){
    return defer({items: getItems()})
}

/*export function addToCart(item){
    cart.includes(item) ? cart.filter((i) => i.id != item.id) : setCart((prev) => [...prev,item])
}*/