"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Top Navigation Bar */}
      <div className="bg-black py-4 px-6 flex items-center justify-between">
        {/* Logo */}
        <div>
          <Link href="/">
            <Image src="/VPlogo.png" alt="VP Logo" width={100} height={24} className="h-6 w-auto" />
          </Link>
        </div>

        {/* Navigation Links (Hidden on small screens) */}
        {/* Removed the entire div element containing the navigation links as requested */}

        {/* Hamburger Menu Icon (Visible on small screens) */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-white focus:outline-none">
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu (Hidden by default, shown when isMenuOpen is true) */}
      <div
        className={`md:hidden absolute top-0 left-0 w-full h-screen bg-black z-50 transform ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out`}
      >
        {/* Close Button */}
        <div className="p-4">
          <button onClick={toggleMenu} className="text-white focus:outline-none">
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        {/* Menu Links */}
        <div className="flex flex-col items-center justify-center h-full">
          <a href="/customer-service" className="py-2 text-lg hover:underline">
            CUSTOMER SERVICE
          </a>
          <a href="#" className="py-2 text-lg hover:underline">
            PROFILE
          </a>
          <a href="https://cryptosignals.ro/register" className="py-2 text-lg hover:underline">
            Deschide Cont
          </a>
          <a href="#" className="py-2 text-lg hover:underline">
            VP ASSISTANT
          </a>
          <a href="#" className="py-2 text-lg hover:underline">
            LOG IN
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <Image src="/hero.png" alt="Hero Image" layout="fill" objectFit="cover" className="absolute inset-0 -z-10" />
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to VP Signals</h1>
          <p className="text-lg md:text-xl mb-8">Your gateway to profitable crypto trading signals.</p>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Learn More</button>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 px-6">
        <h2 className="text-3xl font-semibold mb-6">About Us</h2>
        <p className="text-gray-300 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
          consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id
          est laborum.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-4 text-center">
        <p className="text-gray-500">&copy; {new Date().getFullYear()} VP Signals. All rights reserved.</p>
      </footer>
    </div>
  )
}
