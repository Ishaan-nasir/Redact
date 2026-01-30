'use client'

import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import GeometricShapes from '@/components/GeometricShapes'

export default function LoginPage() {
    const router = useRouter()

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        router.push('/')
    }

    return (
        <body className="min-h-screen flex flex-col items-center relative text-white">
            {/* Full Width Navbar (Visual Only - Bluish Purple) */}
            <Navbar />

            {/* Background Geometric Elements (Decorative) */}
            <GeometricShapes />

            {/* Main Content Wrapper */}
            <main className="flex-grow flex flex-col items-center justify-center w-full px-4 z-10 pt-32 pb-12">

                {/* Main Title */}
                <div className="text-center mb-12 animate-float">
                    <h1 className="text-7xl md:text-9xl font-black font-squid text-stroke-pink tracking-tight">
                        SQUID GAME
                    </h1>
                </div>

                {/* Login Card: Dark background with Pink Border */}
                <div className="w-full max-w-md bg-card-pink rounded-2xl shadow-[0_0_30px_rgba(237,27,118,0.15)] p-8 border-2 border-squid-pink relative overflow-hidden backdrop-blur-sm bg-opacity-95">

                    {/* Subtle top accent line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#ed1b76] via-white to-[#037a76]"></div>

                    {/* Form */}
                    <form className="space-y-5 mt-2" onSubmit={handleLogin}>

                        {/* Username */}
                        <div className="relative group">
                            <input type="text" placeholder="Username"
                                className="w-full bg-black text-white border border-gray-700 rounded-lg py-3.5 px-4 focus:outline-none focus:border-squid-pink focus:ring-1 focus:ring-squid-pink transition-all placeholder-gray-600" />
                        </div>

                        {/* Email ID */}
                        <div className="relative group">
                            <input type="email" placeholder="Email ID"
                                className="w-full bg-black text-white border border-gray-700 rounded-lg py-3.5 px-4 focus:outline-none focus:border-squid-pink focus:ring-1 focus:ring-squid-pink transition-all placeholder-gray-600" />
                        </div>

                        {/* Registration Number */}
                        <div className="relative group">
                            <input type="text" placeholder="Registration Number"
                                className="w-full bg-black text-white border border-gray-700 rounded-lg py-3.5 px-4 focus:outline-none focus:border-squid-pink focus:ring-1 focus:ring-squid-pink transition-all placeholder-gray-600" />
                        </div>

                        {/* Phone Number */}
                        <div className="relative group">
                            <input type="tel" placeholder="Phone Number"
                                className="w-full bg-black text-white border border-gray-700 rounded-lg py-3.5 px-4 focus:outline-none focus:border-squid-pink focus:ring-1 focus:ring-squid-pink transition-all placeholder-gray-600" />
                        </div>

                        {/* Login Button (Pink with Arrow) */}
                        <button type="submit" className="w-full bg-squid-pink hover:bg-[#c01560] text-white font-bold py-3.5 rounded-lg shadow-lg transform transition active:scale-95 uppercase tracking-wider mt-6 flex items-center justify-center gap-2">
                            <span>Login</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
                                <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"></path>
                            </svg>
                        </button>

                    </form>

                    {/* Decorative Bottom Symbols */}
                    <div className="mt-8 flex justify-center space-x-6 opacity-30">
                        <div className="w-4 h-4 rounded-full border-2 border-white"></div>
                        <div className="w-0 h-0 border-l-[8px] border-r-[8px] border-b-[14px] border-l-transparent border-r-transparent border-b-white"></div>
                        <div className="w-4 h-4 border-2 border-white"></div>
                    </div>
                </div>
            </main>
        </body>
    )
}
