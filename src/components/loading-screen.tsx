'use client'

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="flex flex-col items-center gap-6">
        {/* Rotating Saturn Planet */}
        <div className="relative w-24 h-24">
          {/* Saturn Ring */}
          <div className="absolute inset-0 border-4 border-accent/30 rounded-full" style={{
            animation: 'spin 4s linear infinite',
            borderTop: '4px solid transparent',
            borderRight: '4px solid transparent',
            borderBottom: '4px solid transparent',
            borderLeft: '4px solid #00d9ff',
          }} />
          
          {/* Saturn Body */}
          <div className="absolute inset-2 bg-gradient-to-br from-accent/40 to-accent/20 rounded-full flex items-center justify-center shadow-lg" style={{
            boxShadow: '0 0 30px rgba(0, 217, 255, 0.3)',
          }}>
            <div className="w-12 h-12 bg-gradient-to-br from-accent/60 to-accent/30 rounded-full" />
          </div>

          {/* Outer rotating ring */}
          <div className="absolute inset-0 border-2 border-accent/20 rounded-full" style={{
            animation: 'spin 6s linear infinite reverse',
            transform: 'rotateX(65deg)',
          }} />
        </div>

        {/* Loading text */}
        <div className="text-sm text-gray-400 tracking-widest">
          loading
          <span className="inline-block ml-1 animate-pulse">.</span>
          <span className="inline-block ml-1 animate-pulse" style={{ animationDelay: '0.2s' }}>.</span>
          <span className="inline-block ml-1 animate-pulse" style={{ animationDelay: '0.4s' }}>.</span>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  )
}
