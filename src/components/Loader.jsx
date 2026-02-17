
// export default function Loader() {
//     return (
//         <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900">
//             {/* Animated background elements */}
//             <div className="absolute inset-0 overflow-hidden">
//                 <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
//                 <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>
//             </div>

//             {/* Main loader content */}
//             <div className="relative z-10 flex flex-col items-center justify-center gap-12">
//                 {/* Animated circles */}
//                 <div className="relative w-32 h-32">
//                     {/* Outer rotating ring */}
//                     <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-400 border-r-purple-400 animate-spin"></div>

//                     {/* Middle rotating ring - reverse */}
//                     <div className="absolute inset-4 rounded-full border-2 border-transparent border-b-cyan-500 border-l-purple-500 animate-spin-reverse"></div>

//                     {/* Inner pulsing circle */}
//                     <div className="absolute inset-8 rounded-full bg-gradient-to-br from-cyan-500/30 to-purple-500/30 backdrop-blur-md border border-cyan-400/50 animate-pulse flex items-center justify-center">
//                         <div className="w-6 h-6 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 animate-pulse"></div>
//                     </div>
//                 </div>

//                 {/* Loading text with animation */}
//                 <div className="flex flex-col items-center gap-4">
//                     <h1 className="text-3xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 animate-pulse">
//                         LOADING
//                     </h1>

//                     {/* Animated dots */}
//                     <div className="flex gap-2">
//                         <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
//                         <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
//                         <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
//                     </div>

//                     <p className="text-sm text-purple-300/80 font-light tracking-widest mt-4">
//                         INITIALIZING SYSTEM
//                     </p>
//                 </div>

//                 {/* Progress bar */}
//                 <div className="w-48 h-1 bg-slate-800/50 rounded-full overflow-hidden border border-purple-500/30">
//                     <div className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full animate-pulse" style={{ width: '65%' }}></div>
//                 </div>
//             </div>

//             {/* Decorative corner elements */}
//             <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-cyan-400/50 rounded-tl-2xl"></div>
//             <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-purple-400/50 rounded-br-2xl"></div>
//             <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-purple-400/50 rounded-tr-2xl"></div>
//             <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-cyan-400/50 rounded-bl-2xl"></div>
//         </div>
//     );
// }



export default function Loader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-stone-950 z-50">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>
      
      {/* Animated blur orbs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      {/* Main loader content */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Animated loading ring */}
        <div className="relative w-32 h-32">
          {/* Outer rotating ring */}
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-purple-500 border-r-cyan-500 animate-spin"></div>
          
          {/* Middle pulsing ring */}
          <div className="absolute inset-4 rounded-full border border-zinc-700/30 animate-pulse"></div>
          
          {/* Inner rotating ring (opposite direction) */}
          <div 
            className="absolute inset-8 rounded-full border-2 border-transparent border-b-teal-500 border-l-purple-500"
            style={{ animation: 'spin 3s linear reverse infinite' }}
          ></div>

          {/* Center dot with glow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400 shadow-lg shadow-purple-500/50"></div>
          </div>
        </div>

        {/* Loading text */}
        <div className="text-center">
          <p className="text-xl font-semibold bg-gradient-to-r from-purple-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent animate-pulse">
            Loading
          </p>
          <p className="text-sm text-zinc-500 mt-2">Preparing your cosmic experience</p>
        </div>

        {/* Animated dots */}
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce"></div>
          <div 
            className="w-2 h-2 rounded-full bg-cyan-500 animate-bounce"
            style={{ animationDelay: '0.2s' }}
          ></div>
          <div 
            className="w-2 h-2 rounded-full bg-teal-500 animate-bounce"
            style={{ animationDelay: '0.4s' }}
          ></div>
        </div>
      </div>

      {/* Add spin animation for reverse direction */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}