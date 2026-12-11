'use client'

import { useState } from 'react'

const answer =
  'Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum, debitis repellendus! Dolorem beatae ad quisquam molestiae est sit.'

const faqs = [
  { question: '¿Que medios de pago aceptan?', answer },
  { question: '¿Cómo hago el seguimiento de mi pedido?', answer },
  { question: '¿A dónde hacen envíos y cuánto tardan?', answer },
  { question: '¿Que hago si mi pedido llega dañado o recibo otro producto?', answer },
  { question: '¿Cuántos parches vienen en cada paquete?', answer },
  { question: '¿Puedo usarlo de noche o debajo del maquillaje?', answer },
  { question: '¿Como hago una compra?', answer },
  { question: 'Quiero realizar una devolución', answer },
]

const reasons = [
  'Seguimiento de pedido',
  'Medios de pago',
  'Envíos',
  'Pedido dañado',
  'Devolución',
  'Cómo comprar',
  'Otro',
]

export default function FaqsPage() {
  const [open, setOpen] = useState<boolean[]>(() => faqs.map(() => false))
  const [reason, setReason] = useState('')

  return (
    <main className="text-[#322521] tracking-[-7%]">
      <section className="px-6 pt-16 pb-20 lg:px-[90px]">
        <h1 className="text-4xl leading-none font-normal tracking-[-7%]">FAQs</h1>
        <div className="mt-16 border-b border-[#322521]">
          {faqs.map((faq, index) => {
            const isOpen = open[index]
            return (
              <article key={faq.question} className="border-t border-[#322521]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpen((current) => current.map((value, i) => (i === index ? !value : value)))
                  }
                  className="flex w-full items-start justify-between gap-8 pt-7 text-left cursor-pointer"
                >
                  <span className="text-[30px] bold">
                    {faq.question}
                  </span>
                  <span aria-hidden className="text-[40px] leading-none font-normal tracking-[-0.07em]">
                    {isOpen?'-':'+'}
                  </span>
                </button>
                {isOpen ? (
                  <p className="mt-3 mb-6 max-w-[640px] text-[24px] leading-[35px] tracking-[-0.07em]">
                    {faq.answer}
                  </p>
                ) : (
                  <div className="h-6" />
                )}
              </article>
            )
          })}
        </div>
      </section>

      <section className="bg-[#D2DFE5] px-6 py-15 lg:px-[90px]">
        <h2 className="text-[50px] leading-none font-normal tracking-[-0.07em]">
          ¿Tenes un problema o consulta?
        </h2>
        <form
          className="mt-14 flex max-w-[1624px] flex-col gap-10"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-9">
            <input
              name="nombre"
              placeholder="Nombre"
              className="h-[40px] rounded-[5px] border border-[#322521] bg-[#F5F3ED] px-5 text-[18px] tracking-[-0.04em] placeholder:text-[#322521]/75"
            />
            <input
              name="mail"
              type="email"
              placeholder="Mail"
              className="h-[40px] rounded-[5px] border border-[#322521] bg-[#F5F3ED] px-5 text-[18px] tracking-[-0.04em] placeholder:text-[#322521]/75"
            />
          </div>
          <div className="relative">
            <select
              name="motivo"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              className={`h-[40px] w-full appearance-none rounded-[5px] border border-[#322521] bg-[#F5F3ED] px-5 text-[18px] tracking-[-0.04em] ${reason ? 'text-[#322521]' : 'text-[#322521]/75'}`}
            >
              <option value="">Motivo de consulta (elegí una opción)</option>
              {reasons.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <span aria-hidden className="pointer-events-none absolute top-1 right-8 text-[28px] leading-none">
              +
            </span>
          </div>
          <textarea
            name="mensaje"
            placeholder="Mensaje"
            className="h-[150px] resize-none rounded-[5px] border border-[#322521] bg-[#F5F3ED] p-5 text-[18px] tracking-[-0.04em] placeholder:text-[#322521]/75"
          />
          <button
            type="submit"
            className="h-[52px] w-[264px] cursor-pointer rounded-[6px] border border-[#322521] bg-[#C6D66B] text-[22px] tracking-[-0.04em]"
          >
            Enviar
          </button>
        </form>
      </section>
    </main>
  )
}
