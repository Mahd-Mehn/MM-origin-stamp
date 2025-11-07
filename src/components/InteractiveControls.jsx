import { useState, useEffect } from 'react'

export default function InteractiveControls() {
  const [show, setShow] = useState(true)
  const [minimized, setMinimized] = useState(false)
  
  useEffect(() => {
    // Auto-hide after 10 seconds
    const timer = setTimeout(() => {
      setMinimized(true)
    }, 10000)
    
    return () => clearTimeout(timer)
  }, [])
  
  if (!show) return null
  
  return (
    <div className="fixed bottom-6 right-6 z-40">
      {minimized ? (
        <button
          onClick={() => setMinimized(false)}
          className="px-4 py-3 bg-primary-500/20 backdrop-blur-md border border-primary-500/30 rounded-lg text-white hover:bg-primary-500/30 transition-all duration-300 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Controls
        </button>
      ) : (
        <div className="bg-dark-900/90 backdrop-blur-md border border-primary-500/30 rounded-xl p-6 max-w-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-bold text-lg flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
              </svg>
              Interactive Controls
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => setMinimized(true)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              <button
                onClick={() => setShow(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
          
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <div className="w-24 px-2 py-1 bg-primary-500/20 border border-primary-500/30 rounded text-center text-primary-400 font-mono text-xs flex-shrink-0">
                MOUSE
              </div>
              <span className="text-gray-300">Follow trail and hover effects</span>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-24 px-2 py-1 bg-primary-500/20 border border-primary-500/30 rounded text-center text-primary-400 font-mono text-xs flex-shrink-0">
                SCROLL
              </div>
              <span className="text-gray-300">Navigate sections & morph particles</span>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-24 px-2 py-1 bg-primary-500/20 border border-primary-500/30 rounded text-center text-primary-400 font-mono text-xs flex-shrink-0">
                CLICK CUBE
              </div>
              <span className="text-gray-300">Expand blockchain network</span>
            </div>
            
            <div className="border-t border-white/10 pt-3 mt-3">
              <p className="text-gray-400 text-xs mb-2">Keyboard Shortcuts:</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex gap-2 items-center">
                  <kbd className="px-2 py-1 bg-white/10 rounded text-xs font-mono text-primary-400">T</kbd>
                  <span className="text-gray-400 text-xs">Twitter</span>
                </div>
                <div className="flex gap-2 items-center">
                  <kbd className="px-2 py-1 bg-white/10 rounded text-xs font-mono text-primary-400">L</kbd>
                  <span className="text-gray-400 text-xs">LinkedIn</span>
                </div>
                <div className="flex gap-2 items-center">
                  <kbd className="px-2 py-1 bg-white/10 rounded text-xs font-mono text-primary-400">M</kbd>
                  <span className="text-gray-400 text-xs">Medium</span>
                </div>
                <div className="flex gap-2 items-center">
                  <kbd className="px-2 py-1 bg-white/10 rounded text-xs font-mono text-primary-400">1-8</kbd>
                  <span className="text-gray-400 text-xs">Shapes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
