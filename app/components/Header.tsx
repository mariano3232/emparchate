
'use client'

import { useState } from 'react'
import Link from 'next/link'
import Marquee from 'react-fast-marquee'
import CartMenu from './CartMenu'

export default function Header() {
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <header className="w-full pt-0">
        <div className="flex justify-between items-center m-0 p-0 max-h-[60px]">
            <Link href={'/'} className="text-[70px] p-0 m-0 tracking-[-7%]">Emparchate</Link>
            <div className="flex items-center border border-gray-300 rounded w-[800px] h-[50px]">
                <img src={'/icons/search.png'} className="w-[40px] h-[40px] mx-3"/>
                <input placeholder="Buscar..." className="h-full w-full"></input>
            </div>
            <div className="flex gap-5 mr-10">
                <img src={'/icons/user.png'} className="w-[30px] h-[30px]"/>
                <button type="button" aria-label="Carrito" aria-expanded={cartOpen} onClick={() => setCartOpen(true)}>
                    <img src={'/icons/Cart.png'} className="w-[30px] h-[30px]"/>
                </button>
            </div>
        </div>

        <div className='flex justify-between items-center h-[60px] bg-[#B8CCD5] px-5'>
            <p>¿POR QUÉ USAR PARCHES?</p>
            <Link href={'/stock'}>STOCK</Link>
            <p>FAQs</p>
            <p>CONTACTO</p>
            <p>¿QUÉ PARCHE NECESITÁS? HACÉ EL TEST →</p>
        </div>
        <Marquee className='h-[54px] bg-[#C6D66B]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis ea nisi assumenda id sunt, et ullam libero explicabo voluptas beatae distinctio mollitia</Marquee>
        
        <Marquee direction='right' className='h-[54px] bg-[#30231F]'>
            <p className='text-white px-[300px]'>Lorem ipsum dolor, sit amet</p>
            <p className='text-white px-[300px]'>Lorem ipsum dolor, sit amet</p>
        </Marquee>
        <CartMenu open={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
)
}
