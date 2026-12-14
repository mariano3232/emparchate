'use client'
import { useEffect, useState } from "react";
import { getProducts } from "./woocommerce";
import type { Product } from "./types";
import ProductCard from "./components/ProductCard";
import { useTest } from "./components/TestProvider";
import Marquee from "react-fast-marquee";
import Link from "next/link";

const reasons = [
  {
    title: "Acción\nlocalizada",
    number: "01",
    lead: "Actúan justo donde lo necesitas",
    image: "/images/razon1.png",
    points: [
      { number: "02", text: "Más efectivo" },
      { number: "03", text: "Más rápido" },
      { number: "04", text: "No invade el resto de la piel" },
    ],
  },
  {
    title: "Fáciles\nde usar",
    number: "05",
    lead: "Se aplican en segundos y te acompañan todo el dia",
    image: "/images/razon2.png",
    points: [
      { number: "06", text: "Prácticos" },
      { number: "07", text: "Discretos" },
      { number: "08", text: "Sin rutinas complicadas" },
    ],
  },
  {
    title: "Discretos y\ncómodos",
    number: "09",
    lead: "Casi no se ven y se adaptan a tu piel",
    image: "/images/razon3.png",
    points: [
      { number: "10", text: "Ultrafinos" },
      { number: "11", text: "Impermeables" },
      { number: "12", text: "Para usar donde quieras" },
    ],
  },
  {
    title: "Resultados\ninmediatos",
    number: "13",
    lead: "Reducen la inflamación,\nprotege y acelera la recuperación",
    image: "/images/razon4.png",
    points: [
      { number: "14", text: "Protege por horas" },
      { number: "15", text: "Piel más sana" },
      { number: "16", text: "Recuperación\nrápida" },
    ],
  },
  {
    title: "Diferentes\nNecesidades",
    number: "17",
    lead: "Parches de todo tipo y color",
    image: "/images/razon5.png",
    points: [
      { number: "18", text: "Acné" },
      { number: "19", text: "Dolores" },
      { number: "20", text: "Herpes y otras afecciones" },
    ],
  },
]

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const { openTest } = useTest()

  useEffect(() => {
    getProducts().then((res: Product[]) => {
      setProducts(res)
    })
  }, [])

  return (
    <main className="text-[#30231F] tracking-[-7%] flex flex-col">
      <section className="flex items-center aspect-2/1 mt-15 w-full bg-[url('/images/chinafinalhd.gif')] bg-cover bg-no-repeat">
      <div className="w-120 ml-30 flex flex-col gap-10 ">
        <h1 className="text-4xl leading-[0.95] font-normal tracking-tight md:text-[68px]">
          Soluciones que <br/> se pegan.
        </h1>
        <p className="text-xl">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Explicabo, pariatur. Nisi accusantium aliquam quasi consectetur recusandae mollitia.</p>
        <div className="flex gap-5 text-xl">
          <Link href={'/stock'} className="w-full">
            <button className="border w-full bg-white p-3 rounded">Explora los parches</button>
          </Link>
          <button type="button" onClick={openTest} className="border w-full bg-white p-3 rounded cursor-pointer">Encontra tu parche</button>
        </div>
      </div>
      </section>
      
      

      <section className="mx-10 mt-30 ">
        <h2 className="text-4xl mb-15 w-fit tracking-tight font-normal">Best sellers</h2>
        <div className="grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-5">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="px-10 py-20 mt-24 bg-[#ECE1E1]">
        <h2 className="text-5xl w-fit mx-auto tracking-tight font-normal lowercase">modo de uso</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mx-30">
          <div>
            <img src="/images/use1.png" className="" />
            <p className="text-[27px] m-5 mr-15 tracking-[-7%] leading-none">(1) Despegar el parche de la caja por bla bla  bla bla. bla.</p>
          </div>
          <div>
            <img src="/images/use2.png" className="" />
            <p className="text-[27px] m-5 mr-15 tracking-[-7%] leading-none">(2) Controlar que el parche este en condiciones bla  bla.</p>
          </div>
          <div>
            <img src="/images/use3.png" className="" />
            <p className="text-[27px] m-5 mr-15 tracking-[-7%] leading-none">(3) Aplicar sobre una zona sin vello bla  blabla  blabla  bla.</p>
          </div>
        </div>
      </section>

      <section id="razones" className="bg-[#D2DFE5] py-20 px-10 scroll-mt-8">
        <h2 className="text-5xl w-fit mx-auto tracking-tight font-normal my-10">20 razones para elegir usar parches</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-5 lg:mx-30">

          {reasons.map((card) => (
            <div className="border rounded-xl p-5 tracking-[-7%] bg-[#F5F3ED]" key={card.number}>
              <h3 className="text-3xl whitespace-pre-line">{card.title}</h3>
              <div className="w-full border-t-2 border-b-2 flex justify-end py-1">
                <p>{card.number}</p>
              </div>
              <p className="whitespace-pre-line h-[90px]">{card.lead}</p>
              <img src={card.image} alt={card.title.replace("\n", " ")} />

              <div className="flex justify-between border-t-2 border-b-2 py-1">
                <p className="whitespace-pre-line">{card.points[0].text}</p>
                <p>{card.points[0].number}</p>
              </div>

              <div className="flex justify-between py-1">
                <p className="whitespace-pre-line">{card.points[1].text}</p>
                <p>{card.points[1].number}</p>
              </div>

              <div className="flex justify-between border-t-2">
                <p className="whitespace-pre-line max-w-[155px] py-1">{card.points[2].text}</p>
                <p>{card.points[2].number}</p>
              </div>
            </div>
          ))}
          
        </div>
      </section>

      <section className="w-[1200px] mx-auto">
        <h2 className="text-5xl w-fit mx-auto tracking-tight font-normal my-10">¿Qué parche necesitás?</h2>
        <div className="flex justify-between">
          <img src="/images/parche1.png" alt="" className="h-[450px]"/>
          <img src="/images/parche2.png" alt="" className="h-[450px]"/>
          <img src="/images/parche3.png" alt="" className="h-[450px]"/>
        </div>
        <div className="flex justify-between my-20">
          <p className="text-2xl leading-[30px]">Con nuestro test vas a saber<br/>que parche necesitas</p>
          <button type="button" onClick={openTest} className="bg-[#F5F3ED] border rounded text-xl pl-8 pr-4 py-1 cursor-pointer">HACÉ EL TEST</button>
        </div>
      </section>

      <section id="reviews" className="w-full bg-[#D2DFE5] h-[290px] pt-5">
        <h2 className="text-5xl w-fit mx-auto tracking-tight">Reviews</h2>
        <Marquee className="mt-27">
          {
            Array(5).fill(1).map((e,i)=>(
            <div key={i} className="flex mx-7 gap-10 pr-10 pl-5 py-2 bg-[#F5F3ED] items-center border rounded-xl">
              <img src="/icons/user.png" alt="" className="h-10 w-10" />
              <p className="text-xl max-w-[250px] leading-6">Me encanto tal parche por tal y tal cosa bla bla bla.</p>
            </div>
            ))
          }
        </Marquee>
      </section>
    </main>
  );
}
