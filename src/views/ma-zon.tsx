
export default function MaZon() {
  let message = "Hello Ma Zonnnn!!!";
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-white/20 rounded-full mb-4">
              <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-5xl font-bold text-white mb-2 drop-shadow-lg">
              Hello Ma Zonnnn!!!
            </h1>
            <p className="text-white/80 text-lg">Welcome to your amazing React app</p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <div className="text-3xl mb-2">⚡</div>
              <h3 className="text-white font-semibold mb-1">Fast</h3>
              <p className="text-white/70 text-sm">Lightning quick performance</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <div className="text-3xl mb-2">🎨</div>
              <h3 className="text-white font-semibold mb-1">Beautiful</h3>
              <p className="text-white/70 text-sm">Stunning modern design</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <div className="text-3xl mb-2">🚀</div>
              <h3 className="text-white font-semibold mb-1">Powerful</h3>
              <p className="text-white/70 text-sm">Built with React & Tailwind</p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <button className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              Get Started
            </button>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="mt-6 text-center">
          <div className="inline-flex gap-4">
            <div className="w-3 h-3 bg-white/40 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-3 h-3 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    </div>
  )
}
