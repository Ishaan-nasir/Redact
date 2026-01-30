'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { User, Shield, Play, Activity, Info, Volume2, VolumeX } from 'lucide-react'

export default function Dashboard() {
    const [isMuted, setIsMuted] = useState(false)
    const [isVisible, setIsVisible] = useState(false)
    const [playerCount, setPlayerCount] = useState(456)

    // Audio Context for feedback
    const playSound = useCallback((frequency: number, type: OscillatorType = 'sine', duration = 0.1, volume = 0.1) => {
        if (isMuted) return
        try {
            const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)()
            const oscillator = audioCtx.createOscillator()
            const gainNode = audioCtx.createGain()

            oscillator.type = type
            oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime)

            gainNode.gain.setValueAtTime(volume, audioCtx.currentTime)
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration)

            oscillator.connect(gainNode)
            gainNode.connect(audioCtx.destination)

            oscillator.start()
            oscillator.stop(audioCtx.currentTime + duration)
        } catch (e) {
            console.log("Audio play blocked")
        }
    }, [isMuted])

    const handleHover = () => playSound(440, 'square', 0.05, 0.05) // Short tick
    const handleClick = () => playSound(880, 'sine', 0.2, 0.1)   // Confirmation chime

    useEffect(() => {
        setIsVisible(true)
        // Simulate other players "dropping out" or joining
        const interval = setInterval(() => {
            setPlayerCount(prev => Math.max(1, prev + (Math.random() > 0.7 ? -1 : 0)))
        }, 5000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white font-sans overflow-hidden selection:bg-[#ff005a] selection:text-white">
            {/* Background Geometric Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] border-[40px] border-[#ff005a] rounded-full" />
                <div className="absolute bottom-[-5%] right-[-5%] w-[30vw] h-[30vw] border-[40px] border-[#00ffcc]"
                    style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} />
            </div>

            {/* Audio Toggle */}
            <button
                onClick={() => setIsMuted(!isMuted)}
                className="fixed top-8 right-8 z-50 p-3 bg-white/5 hover:bg-white/10 rounded-full transition-all border border-white/10"
            >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>

            {/* Main Content */}
            <main className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6">

                {/* Header Section */}
                <div className={`text-center transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    <div className="inline-flex items-center gap-3 px-4 py-2 mb-6 bg-[#ff005a] rounded-full text-xs font-black tracking-[0.3em] uppercase">
                        <Shield size={14} />
                        Authentication Secure
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black mb-2 tracking-tighter uppercase italic">
                        Welcome, <span className="text-[#ff005a]">Player 001</span>
                    </h1>
                    <p className="text-[#00ffcc] font-mono text-lg tracking-widest uppercase mb-12">
                        The Next Round is Ready for Your Arrival
                    </p>
                </div>

                {/* Action Panel */}
                <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl transition-all duration-1000 delay-300 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>

                    {/* Action 1: Enter */}
                    <button
                        onMouseEnter={handleHover}
                        onClick={handleClick}
                        className="group relative h-64 bg-[#ff005a] hover:bg-[#e60051] transition-all duration-300 overflow-hidden flex flex-col items-center justify-center gap-4 active:scale-95"
                    >
                        <div className="absolute top-4 right-4 text-white/20 font-black text-6xl">01</div>
                        <Play size={48} className="group-hover:scale-125 transition-transform duration-500" fill="currentColor" />
                        <span className="text-2xl font-black uppercase tracking-wider">Enter Arena</span>
                    </button>

                    {/* Action 2: Rules */}
                    <button
                        onMouseEnter={handleHover}
                        onClick={handleClick}
                        className="group relative h-64 border-4 border-[#00ffcc] hover:bg-[#00ffcc] hover:text-[#0a0a0a] transition-all duration-300 overflow-hidden flex flex-col items-center justify-center gap-4 active:scale-95"
                    >
                        <div className="absolute top-4 right-4 opacity-20 font-black text-6xl">02</div>
                        <Info size={48} className="group-hover:rotate-12 transition-transform" />
                        <span className="text-2xl font-black uppercase tracking-wider">The Rules</span>
                    </button>

                    {/* Action 3: Status */}
                    <button
                        onMouseEnter={handleHover}
                        onClick={handleClick}
                        className="group relative h-64 bg-white hover:bg-neutral-200 text-[#0a0a0a] transition-all duration-300 overflow-hidden flex flex-col items-center justify-center gap-4 active:scale-95"
                    >
                        <div className="absolute top-4 right-4 opacity-10 font-black text-6xl">03</div>
                        <Activity size={48} className="group-hover:scale-110 transition-transform" />
                        <span className="text-2xl font-black uppercase tracking-wider">Survivor Log</span>
                    </button>

                </div>

                {/* HUD / Footer Element */}
                <div className={`mt-16 w-full max-w-xl transition-all duration-1000 delay-500 transform ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="flex justify-between items-end mb-4">
                        <div className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-widest text-neutral-500 mb-1">Global Population</span>
                            <span className="text-4xl font-mono font-black text-[#ff005a] tabular-nums">
                                {playerCount.toString().padStart(3, '0')}
                            </span>
                        </div>
                        <div className="text-right">
                            <span className="text-[10px] uppercase tracking-widest text-neutral-500 mb-1">Current Risk</span>
                            <span className="text-xl font-black uppercase text-[#00ffcc]">Critical</span>
                        </div>
                    </div>
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-[#ff005a] to-[#00ffcc] transition-all duration-1000"
                            style={{ width: '68%' }}
                        />
                    </div>
                    <div className="mt-8 flex justify-center gap-8 opacity-40">
                        <div className="w-4 h-4 rounded-full border-2 border-white" />
                        <div className="w-4 h-4 border-2 border-white" />
                        <div className="w-4 h-4 border-2 border-white" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} />
                    </div>
                </div>
            </main>

            {/* Decorative Corner Label */}
            <div className="fixed bottom-8 left-8 flex items-center gap-2 opacity-50">
                <div className="w-2 h-2 bg-[#ff005a] animate-pulse rounded-full" />
                <span className="text-[10px] font-mono tracking-tighter uppercase">Server_Session_09X // HK-Active</span>
            </div>
        </div>
    )
}
