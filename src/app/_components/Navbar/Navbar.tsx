'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import logo from '../../../assets/images/logo.png'
import Image from 'next/image'
import { signOut, useSession } from 'next-auth/react'
import { Badge } from '@/components/ui/badge'
import { DropdownMenuBasic } from '../dropdown/DropDown'

export default function Navbar() {
function logout(){
  signOut({
    callbackUrl: "/login"
  })
}

  const {status, data: session} = useSession()
  const path = [
    {href: '/', content:'Home'},
    {href: '/products', content:'Products'},
    {href: '/brands', content:'Brands'}
  ]

  const auth = [
    {href: '/login', content:'Login'},
    {href: '/register', content:'Register'}
  ]

  const [isOpen, setisOpen]= useState(false)
  function toggle(){
    return setisOpen(!isOpen)
  }


  return <>
      <nav className="bg-gray-200">
      <div className="max-w-screen-xl flex flex-wrap md:flex-nowrap md:gap-15 items-center justify-between mx-auto p-4">
        <a href="https://flowbite.com/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <Image src={logo} alt="logo" width={200} height={100} className="h-12 w-auto"/>
          <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">Fresh cart</span>
        </a>
        <button onClick={toggle} data-collapse-toggle="navbar-default" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" aria-controls="navbar-default" aria-expanded="false">
          <span className="sr-only">Open main menu</span>
          <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth={2} d="M5 7h14M5 12h14M5 17h14" /></svg>
        </button>
        <div className={`${ !isOpen && 'hidden'} w-full md:flex justify-between`} id="navbar-default">
          <ul className="font-medium flex flex-col p-4 md:p-0  rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
            {path.map((elem)=>{
              return<li key={elem.href}>
              <Link href={elem.href} className="block py-2 px-3 text-black bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0" aria-current="page">{elem.content}</Link>
            </li>
            })}
            
          </ul>

          <ul className="font-medium flex justify-center items-center flex-col p-4 md:p-0  rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
            
            {status == 'authenticated'?  <>
            <li className="flex items-center gap-2">
              <Link href="/cart" className="relative flex items-center">
                <span
                  className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full"
                >3</span>
                <svg
                  className="w-6 h-6 text-gray-700 size-6 hover:text-green-600 transition" xmlns="http://www.w3.org/2000/svg" fill="none"
                  viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"
                >
                  <path
                    strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"/>
                </svg>
              </Link>
            </li>

            <li>{session?.user?.name}</li>
            {/* <li onClick={logout}>Logout</li> */}
            <DropdownMenuBasic logout={logout}/>
            </>: auth.map((elem)=>{
              return<li key={elem.href}>
              <Link href={elem.href} className="block py-2 px-3 text-black bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0" aria-current="page">{elem.content}</Link>
            </li>
            })}
            
          </ul>
        </div>
      </div>
    </nav>

  </>
    
}
