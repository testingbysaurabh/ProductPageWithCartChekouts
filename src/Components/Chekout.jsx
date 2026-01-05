import React, { useState } from 'react'
import { useCart } from '../Context/CartContext'

const deliveryOptions = [
    {
        id: 'regular',
        label: 'Regular Shipping',
        subtitle: 'By Fri, Jan 9',
        price: 0,
        oldPrice: 150,
        badge: 'Free above ₹500',
        highlighted: true,
    },
    {
        id: 'quick',
        label: 'Quick Shipping',
        subtitle: 'By Wed, Jan 7',
        price: 220,
    },
    {
        id: 'cod',
        label: 'Cash on Delivery',
        subtitle: 'By Tue, Jan 13',
        price: 210,
    },
    {
        id: 'quick-cod',
        label: 'Quick COD',
        subtitle: 'By Mon, Jan 12',
        price: 350,
    },
]

const Chekout = () => {
    const { cartItems, getTotal, getShippingCost, getFinalTotal } = useCart()
    const [selectedShipping, setSelectedShipping] = useState('regular')
    const [formData, setFormData] = useState({
        email: 'sadaci4434@cucadas.com',
        phone: '12345 67890',
        fullName: '',
        addressLine1: '',
        addressLine2: '',
        pin: '',
        city: '',
        state: '',
        country: 'India',
    })

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const selectedShippingOption = deliveryOptions.find(
        (opt) => opt.id === selectedShipping
    )
    const shippingCost = selectedShippingOption?.price || 0
    const finalTotal = getTotal() + shippingCost

    const formatPrice = (price) => {
        return `₹${price.toLocaleString('en-IN')}`
    }

    return (
        <div className="min-h-screen bg-[#f5f5f7] flex items-start justify-center px-6 py-16">
            <div className="w-full max-w-6xl flex flex-col gap-12 lg:flex-row lg:gap-20">
                {/* Left: Contact and Shipping Details */}
                <div className="flex-1 space-y-8">
                    {/* Header */}
                    <div>
                        <div className="flex items-baseline gap-2 text-[32px] font-semibold text-slate-900">
                            <span className="text-3xl">👋</span>
                            <span>Hi</span>
                        </div>
                        <p className="mt-3 text-[15px] text-slate-600">
                            Let&apos;s get you some March Tees.
                        </p>
                    </div>

                    {/* Email */}
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-[11px] font-medium tracking-[0.08em] uppercase text-slate-500 mb-2"
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full h-16 rounded-xl border border-[#cdd4ff] bg-white px-4 text-[15px] text-slate-900 placeholder:text-slate-400 outline-none shadow-[0_0_0_1px_rgba(74,119,255,0.12)] focus:border-[#4f46e5] focus:shadow-[0_0_0_1px_rgba(79,70,229,0.5),0_10px_25px_rgba(15,23,42,0.08)] transition-all"
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label
                            htmlFor="phone"
                            className="block text-[11px] font-medium tracking-[0.08em] uppercase text-slate-500 mb-2"
                        >
                            Phone
                        </label>
                        <div className="flex items-center gap-2">
                            <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[#cdd4ff] bg-white">
                                <span className="text-xl">🇮🇳</span>
                            </div>
                            <div className="flex h-16 w-20 items-center justify-center rounded-xl border border-[#cdd4ff] bg-white text-[15px] text-slate-900">
                                +91
                            </div>
                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className="flex-1 h-16 rounded-xl border border-[#cdd4ff] bg-white px-4 text-[15px] text-slate-900 placeholder:text-slate-400 outline-none shadow-[0_0_0_1px_rgba(74,119,255,0.12)] focus:border-[#4f46e5] focus:shadow-[0_0_0_1px_rgba(79,70,229,0.5),0_10px_25px_rgba(15,23,42,0.08)] transition-all"
                            />
                        </div>
                    </div>

                    {/* Shipping Address */}
                    <div>
                        <div className="mb-4 flex items-center gap-2">
                            <span className="text-lg">📍</span>
                            <h3 className="text-[14px] font-semibold text-slate-900">
                                Shipping Address
                            </h3>
                        </div>
                        <div className="space-y-4">
                            <input
                                name="fullName"
                                type="text"
                                placeholder="Full name"
                                value={formData.fullName}
                                onChange={handleInputChange}
                                className="w-full h-14 rounded-xl border border-slate-200 bg-white px-4 text-[15px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#4f46e5] focus:shadow-[0_0_0_1px_rgba(79,70,229,0.2)] transition-shadow"
                            />
                            <input
                                name="addressLine1"
                                type="text"
                                placeholder="Address line 1"
                                value={formData.addressLine1}
                                onChange={handleInputChange}
                                className="w-full h-14 rounded-xl border border-slate-200 bg-white px-4 text-[15px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#4f46e5] focus:shadow-[0_0_0_1px_rgba(79,70,229,0.2)] transition-shadow"
                            />
                            <input
                                name="addressLine2"
                                type="text"
                                placeholder="Address line 2 (optional)"
                                value={formData.addressLine2}
                                onChange={handleInputChange}
                                className="w-full h-14 rounded-xl border border-slate-200 bg-white px-4 text-[15px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#4f46e5] focus:shadow-[0_0_0_1px_rgba(79,70,229,0.2)] transition-shadow"
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    name="pin"
                                    type="text"
                                    placeholder="Pin"
                                    value={formData.pin}
                                    onChange={handleInputChange}
                                    className="h-14 rounded-xl border border-slate-200 bg-white px-4 text-[15px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#4f46e5] focus:shadow-[0_0_0_1px_rgba(79,70,229,0.2)] transition-shadow"
                                />
                                <input
                                    name="city"
                                    type="text"
                                    placeholder="City"
                                    value={formData.city}
                                    onChange={handleInputChange}
                                    className="h-14 rounded-xl border border-slate-200 bg-white px-4 text-[15px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#4f46e5] focus:shadow-[0_0_0_1px_rgba(79,70,229,0.2)] transition-shadow"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    name="state"
                                    type="text"
                                    placeholder="State"
                                    value={formData.state}
                                    onChange={handleInputChange}
                                    className="h-14 rounded-xl border border-slate-200 bg-white px-4 text-[15px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#4f46e5] focus:shadow-[0_0_0_1px_rgba(79,70,229,0.2)] transition-shadow"
                                />
                                <input
                                    name="country"
                                    type="text"
                                    value={formData.country}
                                    onChange={handleInputChange}
                                    className="h-14 rounded-xl border border-slate-200 bg-white px-4 text-[15px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#4f46e5] focus:shadow-[0_0_0_1px_rgba(79,70,229,0.2)] transition-shadow"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Delivery Options */}
                    <div className="rounded-2xl bg-white shadow-[0_24px_60px_rgba(15,23,42,0.08)] px-6 py-5">
                        <div className="mb-4 flex items-center gap-2 text-[14px] font-semibold text-slate-900">
                            <span className="text-lg">🚚</span>
                            <span>Delivery Options</span>
                        </div>

                        <div className="space-y-3">
                            {deliveryOptions.map((opt) => (
                                <button
                                    key={opt.id}
                                    onClick={() => setSelectedShipping(opt.id)}
                                    className={`w-full text-left rounded-xl border px-5 py-4 flex items-center justify-between ${selectedShipping === opt.id
                                        ? 'border-[#cfd8ff] bg-[#f3f5ff]'
                                        : 'border-slate-200 bg-white hover:bg-slate-50'
                                        }`}
                                >
                                    <div>
                                        <p className="text-[14px] font-medium text-slate-900">
                                            {opt.label}
                                        </p>
                                        <p className="mt-1 text-[12px] text-slate-500">
                                            {opt.subtitle}
                                        </p>
                                    </div>
                                    <div className="text-right text-[13px] text-slate-900">
                                        {opt.oldPrice && opt.price === 0 && (
                                            <p className="text-[12px] text-slate-400 line-through">
                                                {formatPrice(opt.oldPrice)}
                                            </p>
                                        )}
                                        <p className="font-medium">
                                            {opt.price === 0 ? 'Free' : formatPrice(opt.price)}
                                        </p>
                                        {opt.badge && (
                                            <p className="mt-0.5 text-[11px] text-slate-400">
                                                {opt.badge}
                                            </p>
                                        )}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Payment Method */}
                    <div className="rounded-2xl bg-white shadow-[0_24px_60px_rgba(15,23,42,0.08)] px-6 py-5">
                        <div className="mb-4 flex items-center gap-2 text-[14px] font-semibold text-slate-900">
                            <span className="text-lg">💳</span>
                            <span>Payment Method</span>
                        </div>

                        {/* Debit / Credit Card accordion header */}
                        <button className="mb-4 flex w-full items-center justify-between rounded-xl bg-[#f6f7fb] px-4 py-3">
                            <div>
                                <p className="text-[13px] font-medium text-slate-900">
                                    Debit or Credit Card
                                </p>
                                <p className="mt-0.5 text-[11px] text-slate-500">
                                    Visa, Mastercard, Amex and others
                                </p>
                            </div>
                            <span className="text-slate-400 text-sm">▾</span>
                        </button>

                        {/* Card information */}
                        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 pt-3 pb-4">
                            <p className="mb-2 text-[11px] text-slate-500">Card information</p>
                            <div className="flex items-center justify-between rounded-lg bg-white px-3 py-3 border border-slate-200">
                                <input
                                    type="text"
                                    placeholder="1234 1234 1234 1234"
                                    className="w-full border-none bg-transparent text-[13px] text-slate-900 placeholder:text-slate-400 outline-none"
                                />
                                <div className="ml-2 flex gap-1 text-[10px] text-slate-500">
                                    <span>VISA</span>
                                    <span>MASTER</span>
                                    <span>AMEX</span>
                                </div>
                            </div>

                            <div className="mt-2 grid grid-cols-3 gap-2">
                                <input
                                    type="text"
                                    placeholder="MM / YY"
                                    className="col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-900 placeholder:text-slate-400 outline-none"
                                />
                                <input
                                    type="text"
                                    placeholder="CVC"
                                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-900 placeholder:text-slate-400 outline-none"
                                />
                            </div>

                            <p className="mt-3 text-[10px] text-slate-400">
                                We&apos;ll securely save your payment preference for future payments
                                in accordance with our terms.
                            </p>
                        </div>

                        {/* Other payment options */}
                        <div className="mt-4 space-y-2">
                            <button className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left hover:bg-slate-50">
                                <div>
                                    <p className="text-[13px] font-medium text-slate-900">UPI</p>
                                    <p className="mt-0.5 text-[11px] text-slate-500">
                                        UPI ID and apps
                                    </p>
                                </div>
                                <span className="text-slate-400 text-sm">▸</span>
                            </button>

                            <button className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left hover:bg-slate-50">
                                <div>
                                    <p className="text-[13px] font-medium text-slate-900">
                                        Net Banking
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-slate-500">
                                        Pay via your bank account
                                    </p>
                                </div>
                                <span className="text-slate-400 text-sm">▸</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right: Order Summary */}
                <div className="w-full max-w-sm lg:max-w-xs lg:pt-4">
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
                                    <div>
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
                                    </div>
                                    <p className="text-[14px] font-medium text-slate-900">
                                        {formatPrice(item.price * item.quantity)}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Shipping */}
                        <div className="mt-4 space-y-2 border-b border-slate-100 pb-4">
                            <div className="flex items-center justify-between">
                                <p className="text-[13px] text-slate-600">
                                    {selectedShippingOption?.label}
                                </p>
                                <div className="text-right">
                                    {selectedShippingOption?.oldPrice &&
                                        selectedShippingOption?.price === 0 && (
                                            <p className="text-[12px] text-slate-400 line-through">
                                                {formatPrice(selectedShippingOption.oldPrice)}
                                            </p>
                                        )}
                                    <p className="text-[13px] font-medium text-slate-900">
                                        {selectedShippingOption?.price === 0
                                            ? 'Free'
                                            : formatPrice(selectedShippingOption?.price || 0)}
                                    </p>
                                    {selectedShippingOption?.subtitle && (
                                        <p className="text-[11px] text-slate-400">
                                            {selectedShippingOption.subtitle}
                                        </p>
                                    )}
                                </div>
                            </div>
                            {selectedShippingOption?.price === 0 &&
                                selectedShippingOption?.oldPrice && (
                                    <div className="flex items-center justify-between">
                                        <p className="text-[13px] text-slate-600">Free Shipping</p>
                                        <p className="text-[13px] font-medium text-green-600">
                                            -{formatPrice(selectedShippingOption.oldPrice)}
                                        </p>
                                    </div>
                                )}
                        </div>

                        {/* Gift code button */}
                        <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-3 text-[13px] font-medium text-slate-700 hover:bg-slate-50">
                            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-300 text-slate-500">
                                +
                            </span>
                            <span>Apply store credit or gift code</span>
                        </button>

                        {/* Proceed to Pay Button */}
                        <button className="mt-6 w-full rounded-xl bg-[#4f46e5] px-6 py-4 text-[15px] font-semibold text-white shadow-[0_14px_30px_rgba(79,70,229,0.35)] hover:bg-[#4338ca] transition-colors">
                            Proceed to Pay {formatPrice(finalTotal)}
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

export default Chekout
