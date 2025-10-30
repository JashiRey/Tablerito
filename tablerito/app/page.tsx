"use client"
import { useState } from "react"
import LoginCard from "./components/LoginCard"
import SignupCard from "./components/SignupCard"
import Title from "./components/Title"

export default function Home() {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div className='flex flex-col justify-center items-center h-screen bg-gray-100'>
      <Title />
      <div className='relative w-[400px] h-[400px] perspective'>
        <div
          className={`absolute inset-0 transition-transform duration-900 transform-style-preserve-3d ${
            isFlipped ? "rotate-y-180" : ""
          }`}>
          {/* Lado del LOGIN */}
          <LoginCard girarCarta={() => setIsFlipped(true)} />

          {/* Lado del SIGNUP */}
          <SignupCard girarCarta={() => setIsFlipped(false)} />
        </div>
      </div>
    </div>
  )
}
