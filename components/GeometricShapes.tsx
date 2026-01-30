export default function GeometricShapes() {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-40">
            {/* Circle */}
            <div className="absolute top-[20%] left-[10%] w-32 h-32 border-[8px] border-white rounded-full animate-float opacity-20"></div>
            {/* Triangle */}
            <div className="absolute bottom-[15%] right-[10%] w-0 h-0 border-l-[60px] border-r-[60px] border-b-[100px] border-l-transparent border-r-transparent border-b-[#ed1b76] animate-float delay-1 opacity-20"></div>
            {/* Square */}
            <div className="absolute top-[30%] right-[20%] w-24 h-24 border-[8px] border-[#037a76] animate-float delay-2 opacity-20"></div>
        </div>
    )
}
