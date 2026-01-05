import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../Context/CartContext'

const Cart = () => {
    const navigate = useNavigate()
    const { cartItems, updateQuantity, getTotal } = useCart()
    const [email, setEmail] = useState('')

    const handleNext = () => {
        if (email.trim()) {
            navigate('/checkout')
        }
    }

    const formatPrice = (price) => {
        return `₹${price.toLocaleString('en-IN')}`
    }

    return (
        <div className="min-h-screen bg-[#f5f5f7] flex items-start justify-center px-6 py-16">
            <div className="w-full max-w-5xl flex flex-col gap-12 lg:flex-row lg:gap-20">
                {/* Left: Email / Login */}
                <div className="flex-1">
                    <div className="mb-10">
                        <div className="flex items-baseline gap-2 text-[32px] font-semibold text-slate-900">
                            <span className="text-3xl">👋</span>
                            <span>Hi</span>
                        </div>
                        <p className="mt-3 text-[15px] text-slate-600">
                            Let&apos;s get you some March Tees.
                        </p>
                    </div>

                    <div className="max-w-xl">
                        <label
                            htmlFor="email"
                            className="block text-[11px] font-medium tracking-[0.08em] uppercase text-slate-500 mb-2"
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            placeholder="you@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full h-16 rounded-xl border border-[#cdd4ff] bg-white px-4 text-[15px] text-slate-900 placeholder:text-slate-400 outline-none shadow-[0_0_0_1px_rgba(74,119,255,0.12)] focus:border-[#4f46e5] focus:shadow-[0_0_0_1px_rgba(79,70,229,0.5),0_10px_25px_rgba(15,23,42,0.08)] transition-all"
                        />
                    </div>
                    <button
                        id="next"
                        onClick={handleNext}
                        disabled={!email.trim()}
                        className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#4f46e5] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_14px_30px_rgba(79,70,229,0.35)] hover:bg-[#4338ca] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Next
                    </button>
                </div>

                {/* Right: Order Summary */}
                <div id='Right:Order-Summary' className="w-full max-w-sm lg:max-w-xs lg:pt-4">
                    <div className="rounded-2xl bg-white shadow-[0_24px_60px_rgba(15,23,42,0.12)] px-6 py-6">
                        {/* Header */}
                        <div className="mb-5 flex items-start justify-between">
                            <div className="flex items-center gap-2">
                                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100">
                                    <span className="text-[15px]">📦</span>
                                </div>
                                <h2 className="text-[15px] font-semibold text-slate-900">
                                    Your Order
                                </h2>
                            </div>
                            <button className="text-[13px] font-medium text-slate-400 hover:text-slate-600">
                                Edit
                            </button>
                        </div>

                        {/* Line items */}
                        <div className="space-y-4 border-b border-slate-100 pb-4">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <p className="text-[14px] font-medium text-slate-900">
                                                {item.name}
                                            </p>
                                            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-slate-100 px-1.5 text-[11px] font-medium text-slate-700">
                                                {item.quantity}
                                            </span>
                                        </div>
                                        <p className="mt-1 text-[12px] text-slate-500">
                                            {item.size} · {item.variant}
                                        </p>
                                        {/* Quantity Controls */}
                                        <div className="mt-2 flex items-center gap-2">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 transition-colors"
                                            >
                                                −
                                            </button>
                                            <span className="text-[13px] font-medium text-slate-900 min-w-[24px] text-center">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                    <p className="text-[14px] font-medium text-slate-900 ml-4">
                                        {formatPrice(item.price * item.quantity)}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Subtotal */}
                        <div className="mt-4 flex items-center justify-between border-b border-slate-100 pb-4">
                            <p className="text-[14px] font-medium text-slate-900">Subtotal</p>
                            <p className="text-[14px] font-semibold text-slate-900">
                                {formatPrice(getTotal())}
                            </p>
                        </div>

                        {/* Gift code button */}
                        <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-3 text-[13px] font-medium text-slate-700 hover:bg-slate-50">
                            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-300 text-slate-500">
                                +
                            </span>
                            <span>Apply store credit or gift code</span>
                        </button>
                    </div>

                    {/* Fine print */}
                    <div className="mt-6 max-w-sm text-[11px] leading-relaxed text-slate-400">
                        <p>
                            No returns or exchanges on products marked as final sale. Shipping
                            cost and credits are non-refundable. Read our{' '}
                            <span className="underline">return policy</span>.
                        </p>
                        <p className="mt-3">
                            By clicking above and completing your order, you agree to March&apos;s{' '}
                            <span className="underline">terms</span> &amp;{' '}
                            <span className="underline">privacy policy</span>.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cart