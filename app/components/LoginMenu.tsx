'use client'

import { FormEvent, useEffect, useState } from 'react'
import { getSession, login, logout, type Session } from '../services'
import { registerAccount } from '../woocommerce'

export default function LoginMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [session, setSession] = useState<Session | null>(null)
  const [view, setView] = useState<'login' | 'register'>('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [registerPassword, setRegisterPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  useEffect(() => {
    setSession(getSession())
    if (!open) setView('login')
  }, [open])

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError('')
    setPending(true)
    login(username.trim(), password)
      .then((next) => {
        setSession(next)
        setPassword('')
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setPending(false))
  }

  function onRegister(event: FormEvent) {
    event.preventDefault()
    setError('')
    setPending(true)
    registerAccount(name.trim(), email.trim(), registerPassword)
      .then(() => login(email.trim(), registerPassword))
      .then((next:any) => {
        setSession(next)
        setRegisterPassword('')
        setView('login')
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setPending(false))
  }

  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`}>
      <button
        type="button"
        aria-label="Cerrar inicio de sesión"
        onClick={onClose}
        className={`absolute inset-0 bg-black/10 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={view === 'register' ? 'Crear cuenta' : 'Iniciar sesión'}
        className={`absolute top-0 right-0 flex h-full w-full max-w-[360px] flex-col bg-[#F5F3ED] text-[#322521] transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between gap-3 px-5 pt-4">
          <h2 className="text-xl leading-none tracking-[-0.04em]">{view === 'register' && !session ? 'Crear cuenta' : 'Iniciar sesión'}</h2>
          <button type="button" onClick={onClose} aria-label="Cerrar" className="text-2xl leading-none">
            <span className="inline-block rotate-45">+</span>
          </button>
        </div>
        <div className="mx-5 mt-3 border-t border-[#322521]" />

        {session ? (
          <div className="flex flex-1 flex-col px-5 pt-6">
            <p className="text-sm tracking-[-0.04em]">Sesión iniciada como</p>
            <p className="mt-1 text-2xl tracking-[-0.04em]">{session.name}</p>
            <p className="mt-1 text-sm opacity-70">{session.email}</p>
            <button
              type="button"
              className="mt-8 h-12 rounded-md border border-[#322521]"
              onClick={() => {
                logout()
                setSession(null)
              }}
            >
              Cerrar sesión
            </button>
          </div>
        ) : view === 'login' ? (
          <form onSubmit={onSubmit} className="flex flex-1 flex-col gap-4 px-5 pt-6">
            <label className="flex flex-col gap-3 text-sm tracking-[-0.04em]">
              Usuario o email
              <input
                type="text"
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
                className="h-11 rounded-md border border-[#322521] bg-transparent px-3"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm tracking-[-0.04em]">
              Contraseña
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                className="h-11 rounded-md border border-[#322521] bg-transparent px-3"
              />
            </label>
            {error ? <p className="text-sm text-red-700">{error}</p> : null}
            <p>Olvidaste tu contraseña?</p>
            <p>
              ¿No tenés cuenta?{' '}
              <button type="button" onClick={() => { setError(''); setView('register') }} className="border-b">
                Registrate
              </button>
            </p>
            <button type="submit" disabled={pending} className="mt-2 h-12 border rounded-md bg-[#C6D66B] disabled:opacity-60">
              {pending ? 'Ingresando...' : 'Ingresar'}
            </button>
          </form>
        ) : !session ? (
          <form onSubmit={onRegister} className="flex flex-1 flex-col gap-4 px-5 pt-6">
            <label className="flex flex-col gap-3 text-sm tracking-[-0.04em]">
              Nombre
              <input
                type="text"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                className="h-11 rounded-md border border-[#322521] bg-transparent px-3"
              />
            </label>
            <label className="flex flex-col gap-3 text-sm tracking-[-0.04em]">
              Email
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="h-11 rounded-md border border-[#322521] bg-transparent px-3"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm tracking-[-0.04em]">
              Contraseña
              <input
                type="password"
                autoComplete="new-password"
                value={registerPassword}
                onChange={(event) => setRegisterPassword(event.target.value)}
                required
                className="h-11 rounded-md border border-[#322521] bg-transparent px-3"
              />
            </label>
            {error ? <p className="text-sm text-red-700">{error}</p> : null}
            <p>
              ¿Ya tenes cuenta?{' '}
              <button type="button" onClick={() => { setError(''); setView('login') }} className="border-b">
                Inicia sesión
              </button>
            </p>
            <button type="submit" disabled={pending} className="mt-2 h-12 border rounded-md bg-[#C6D66B] disabled:opacity-60">
              {pending ? 'Ingresando...' : 'Ingresar'}
            </button>
          </form>
        ) : null}
      </aside>
    </div>
  )
}
