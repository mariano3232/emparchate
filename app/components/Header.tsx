
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Marquee from 'react-fast-marquee'
import CartMenu from './CartMenu'
import LoginMenu from './LoginMenu'
import TestMenu from './TestMenu'
import { useCart } from './CartProvider'
import { useTest } from './TestProvider'

export default function Header() {
  const [loginOpen, setLoginOpen] = useState(false)
  const { units, cartOpen, openCart, closeCart } = useCart()
  const { testOpen, openTest } = useTest()
  const pathname = usePathname()

  return (
    <header className="w-full pt-0">
        <div className="flex justify-between items-center m-0 p-0 max-h-[60px]">
            <Link href={'/'} className="text-[70px] p-0 m-0 tracking-[-7%]">Emparchate</Link>
            <div className="flex items-center border border-gray-300 rounded w-[800px] h-[50px]">
                <img src={'/icons/search.png'} className="w-[40px] h-[40px] mx-3"/>
                <input placeholder="Buscar..." className="h-full w-full"></input>
            </div>
            <div className="flex gap-5 mr-10">
                <Link href={'/'}>
                  <img src={'/icons/home.png'} className="w-[29px] mt-[7px]"/>
                </Link>
                <div className='w-[1px] h-6 my-2 border-r'></div>
                <button type="button" aria-label="Iniciar sesión" onClick={() => setLoginOpen(true)}>
                  <img src={'/icons/hearth.png'} className="w-[24px] h-[24px]"/>
                </button>
                <button type="button" aria-label="Iniciar sesión" aria-expanded={loginOpen} onClick={() => setLoginOpen(true)}>
                    <img src={'/icons/user.png'} className="w-[24px] h-[24px]"/>
                </button>
                <button type="button" aria-label={`Carrito, ${units} unidades`} aria-expanded={cartOpen} onClick={openCart} className="relative">
                    <img src={'/icons/Cart.png'} className="w-[30px] h-[30px]"/>
                    <span className="absolute -top-2 -right-3 flex h-5 min-w-5 items-center justify-center rounded-md bg-[#C6D66B] px-1 text-xs leading-none text-[#322521]">{units}</span>
                </button>
            </div>
        </div>

        <div className='flex justify-between items-center h-[60px] bg-[#B8CCD5] px-5'>
            <Link
              href="/#reviews"
              onClick={(event) => {
                if (pathname !== '/') return
                event.preventDefault()
                document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              REVIEWS
            </Link>

            <Link
              href="/#razones"
              onClick={(event) => {
                if (pathname !== '/') return
                event.preventDefault()
                document.getElementById('razones')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              ¿POR QUÉ USAR PARCHES?
            </Link>
            <Link href={'/stock'}>STOCK</Link>
            <Link href="/faqs">FAQs</Link>
            <button type="button" onClick={openTest} aria-expanded={testOpen} className="cursor-pointer">
              EMPARCHA TEST →
            </button>
        </div>
        <Marquee className='h-[54px] bg-[#C6D66B]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis ea nisi assumenda id sunt, et ullam libero explicabo voluptas beatae distinctio mollitia</Marquee>
        
        <Marquee direction='right' className='h-[54px] bg-[#30231F]'>
            <p className='text-white px-[300px]'>Lorem ipsum dolor, sit amet</p>
            <p className='text-white px-[300px]'>Lorem ipsum dolor, sit amet</p>
        </Marquee>
        <LoginMenu open={loginOpen} onClose={() => setLoginOpen(false)} />
        <CartMenu open={cartOpen} onClose={closeCart} />
        <TestMenu />
        {units > 0 && !cartOpen ? (
          <button
            type="button"
            onClick={openCart}
            aria-label={`Abrir carrito, ${units} unidades`}
            className="fixed right-6 bottom-6 z-40 flex items-center gap-3 rounded-md bg-[#C6D66B] px-4 py-3 text-[#322521] shadow-lg hover:scale-105 transition duration-300 cursor-pointer"
          >
            <img src="/icons/Cart.png" alt="" className="h-7 w-7" />
            <span className="text-sm tracking-[-0.04em]">{units} unid</span>
          </button>
        ) : null}
    </header>
)
}
