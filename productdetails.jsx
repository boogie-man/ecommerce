import { defer, useLoaderData, Link, Await, useNavigate, useOutletContext  } from "react-router-dom"
import { getItems } from "./api"
import { Suspense } from "react"

export default function ProductDetails(){
    const data = useLoaderData()
    const navigate = useNavigate()
    const {cart, addToCart,removeFromCart} = useOutletContext()
    //console.log(useOutletContext())

    return(
        <Suspense fallback={<div>Loading.....</div>}>
            <button onClick={() => navigate(-1)} >{`< back`}</button>
            <Await resolve={data.products}>
                {(item) => {
                return (
                    <div>
                        <h4>{item.name}</h4>
                        <div>
                            <img src={item.imageUrl} alt="productlogo" />
                            <span>{item.stock}</span>
                            <div>
                                <p>{item.price}</p>
                                <p>{item.category}</p>
                                <p>{item.type}</p>
                            </div>
                            <div>
                                <Link to="/cart" ><button onClick={() => addToCart(item)} >purchase</button></Link>
                                <button onClick={() => addToCart(item)} > add to cart</button>
                                {cart.lenght > 0 ? <button onClick={() => removeFromCart(item)} >remove from cart</button>:''}
                            </div>
                        </div>
                    </div>
                )}
                }
            </Await>
        </Suspense>
    )
}

export async function loader({params}){
    return defer({products: getItems(params.id)})
}
