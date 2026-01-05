import React from 'react'
import cart from '../assets/cart.svg'
import ast1 from "../assets/asset0.jpeg"
import ast2 from "../assets/asset1.jpeg"
import ast3 from "../assets/asset2.jpeg"
import ast4 from "../assets/asset3.jpeg"
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../Context/CartContext'
// import { Link } from 'react-router-dom'
// Link



const ProductPage = () => {
    let asts = [ast1, ast2, ast3, ast4]
    const navigate = useNavigate()
    const { setCartFromProduct } = useCart()

    const handleAddToCart = () => {
        setCartFromProduct({
            id: 1,
            name: 'Heather Grey',
            size: 'M',
            variant: 'Classic V',
            price: 1500,
        })
        navigate('/cart')
    }
    return (
        <div>
            <div id="header" className=' p-9 relative z-10 ' >
                <nav className='flex justify-between items-center'>
                    <div className='flex gap-4 items-center'>
                        {/* <p className='font-light text-4xl'>=</p> */}
                        <i class="fa-solid fa-bars"></i>
                        <button>Shop</button>
                        <button>The Difference</button>
                    </div>
                    <div className='flex gap-4 items-center justify-between'>
                        <p>MARCH</p>
                        <Link to="/cart"><img src={cart} alt="cart" className='w-8 h-8' /></Link>
                        {/* <p>dot</p> */}

                    </div>
                </nav>
            </div>
            <div id="content" className=' flex absolute top-0 left-0 w-full h-full '>
                <div id="left" className='w-[45vw] h-screen'>
                    <img src={ast1} alt="" className=' w-full h-full object-cover ' />
                </div>
                <div id="right" className='mt-40 w-[55vw] h-[95vh] ml-20 '>
                    <div id="proslect" className='flex gap-4 '>
                        <button className='border p-2 rounded-2xl'>Classic Crew</button>
                        <button className='border p-2 rounded-2xl'>Classic V</button>
                        <button className='border p-2 rounded-2xl'>Classic LS</button>
                        <button className='border p-2 rounded-2xl'>Classic Henley</button>
                    </div>
                    <div id="colorpicker" className='flex gap-4 mt-10'>
                        <p className='bg-[#253a4f] h-6 w-6 rounded-full border'></p>
                        <p className='bg-[#254139] h-6 w-6 rounded-full border'></p>
                        <p className='bg-[#A3A4A2] h-6 w-6 rounded-full border'></p>
                        <p className='bg-[#111111] h-6 w-6 rounded-full border'></p>
                    </div>
                    <div>
                        <div className='w-80  text-3xl mt-4' >Heather Grey Mélange
                            100% Supima Cotton
                            Invisible Stitching
                            Classic V-Neck
                        </div>
                        <p className='text-blue-600 mt-10'>Learn More</p>
                    </div>
                    <div id="size" className='flex gap-2 mt-10'>
                        <button id="btn-xs" className='h-12 w-12 border-gray-300 border p-2 rounded-3xl'>XS</button>
                        <button id="btn-s" className='h-12 w-12 border-gray-300 border p-2 rounded-3xl'>S</button>
                        <button id="btn-m" className='h-12 w-12 border-gray-300 border p-2 rounded-3xl'>M</button>
                        <button id="btn-l" className='h-12 w-12 border-gray-300 border p-2 rounded-3xl'>L</button>
                        <button id="btn-xl" className='h-12 w-12 border-gray-300 border p-2 rounded-3xl'>XL</button>
                        <button id="btn-2xl" className='h-12 w-12 border-gray-300 border p-2 rounded-3xl'>2XL</button>
                        <button id="btn-3xl" className='h-12 w-12 border-gray-300 border p-2 rounded-3xl'>3XL</button>
                        <button id="btn-sizeGuide" className='h-12 w-32 border-gray-300 border p-2 rounded-3xl'>Sizing</button>
                    </div>
                    <div id="stockdetail" className='mt-10'>
                        <span className='font-bold'>In stock ·</span> <span>Ships in 7 hours · </span>14-day easy returns
                    </div>
                    <div id="priceCart" className='mt-10'>
                        <button
                            onClick={handleAddToCart}
                            className='flex flex-col rounded-3xl w-40 h-13 bg-gray-700 items-center justify-center hover:bg-gray-800 transition-colors'
                        >
                            <span className='text-white mt-1'>Add For ₹1500</span>
                            <span className='text-gray-400 text-[6px]'>MRP (INC.OF ALL TAXES)</span>
                        </button>
                    </div>
                </div>
            </div>
            {/* <div id="footer" className='border'></div> */}
        </div>
    )
}

export default ProductPage