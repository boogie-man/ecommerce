import React from "react";
import { NavLink, Outlet } from "react-router-dom";
export default function Layout(){

    const [cart, setCart] = React.useState([]);

    function addToCart(item){
        setCart(
            (items) => [...items, item]
        )
    }

function removeFromCart(cartItem){
    setCart(
        (items) => items.filter((item) => item.id !== cartItem.id)
    )
}

    return (
        <div className="mx-2 my-1">
            <header className="flex">
                <div><NavLink to={`/`}>ECOMM</NavLink></div>
                <nav className="px-2">
                    <ul className="flex space-x-2">
                        <li><NavLink to={`cart`}><span></span></NavLink></li>
                        <li><NavLink to={`categories`}>categories</NavLink></li>
                        <li><NavLink to={`user`}>Profile</NavLink></li>
                        <li><NavLink to={`cart`}>Cart</NavLink></li>
                        <li><NavLink to={`login`}>Login</NavLink></li>
                    </ul>
                </nav>
            </header>
            <Outlet context={{cart, addToCart, removeFromCart}} />
            <footer>
                <h1>the boogieman&copy;2025</h1>
            </footer>
        </div>
    )
}