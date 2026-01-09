import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/20 bg-white/70 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-white p-1.5 rounded-lg shadow-sm border border-gray-100 text-xl group-hover:scale-110 transition-transform duration-300">
                
              </div>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                Pencil
              </span>
              <span className="text-gray-900">AI</span>
            </h1>
          </Link>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <Link 
              href="/" 
              className="px-4 py-2 text-sm font-semibold text-gray-600 hover:text-blue-600 hover:bg-blue-50/50 rounded-full transition-all duration-200"
            >
              Home
            </Link>
            <Link 
              href="/ai-cards" 
              className="px-4 py-2 text-sm font-semibold text-gray-600 hover:text-blue-600 hover:bg-blue-50/50 rounded-full transition-all duration-200"
            >
              All AI Tools
            </Link>
            
            {/* Minimalist Action Button */}
            <div className="ml-4 h-6 w-[1px] bg-gray-200 mx-2"></div>
            <button className="ml-2 px-5 py-2 text-sm font-bold text-white bg-gray-900 rounded-full hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300">
              Get Started
            </button>
          </nav>

          {/* Mobile Menu Icon (Placeholder) */}
          <div className="md:hidden text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </div>

        </div>
      </div>
    </header>
  );
}